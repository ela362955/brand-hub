
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, Plus, Trash2, GripVertical, Image as ImageIcon, Save, LayoutTemplate } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

// Types for Sections
type SectionType = "hero" | "about" | "products" | "testimonials" | "contact";

interface BaseSection {
    id: string;
    type: SectionType;
    title?: string;
}

interface HeroSection extends BaseSection {
    type: "hero";
    headline: string;
    subheadline: string;
    bgImage: string;
    avatar: string;
}

interface AboutSection extends BaseSection {
    type: "about";
    content: string;
}

interface ProductsSection extends BaseSection {
    type: "products";
    productIds: number[]; // Mocking selected product IDs
}

interface TestimonialItem {
    id: string;
    name: string;
    role: string;
    quote: string;
    avatar: string;
}

interface TestimonialsSection extends BaseSection {
    type: "testimonials";
    items: TestimonialItem[];
}

interface ContactSection extends BaseSection {
    type: "contact";
    email: string;
    lineId: string;
    bookingLink: string;
}

type Section = HeroSection | AboutSection | ProductsSection | TestimonialsSection | ContactSection;

// Mock Initial Data
const INITIAL_SECTIONS: Section[] = [
    {
        id: "1",
        type: "hero",
        title: "主視覺",
        headline: "用靈魂的語言，解讀你的人生藍圖",
        subheadline: "資深靈魂療癒師 / 語斷師 - 劉映彤 (Tw516)",
        bgImage: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=2000",
        avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Tw516",
    },
    {
        id: "2",
        type: "about",
        title: "關於我",
        content: "我是一名致力於幫助人們找回內在力量的療癒師。透過多年的經驗...",
    },
    {
        id: "3",
        type: "contact",
        title: "聯絡資訊",
        email: "tw516@example.com",
        lineId: "@tw516",
        bookingLink: "/booking/tw516",
    }
];

export default function PersonalPageBuilder() {
    const [sections, setSections] = useState<Section[]>([]);
    const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
    const [previewMode, setPreviewMode] = useState(false);
    const [loading, setLoading] = useState(true);

    // Fetch Profile on Mount
    useEffect(() => {
        fetch("/api/profile")
            .then(res => res.json())
            .then(data => {
                if (data.sections) {
                    try {
                        const parsed = JSON.parse(data.sections);
                        setSections(parsed.length > 0 ? parsed : INITIAL_SECTIONS);
                    } catch (e) {
                        console.error("Failed to parse sections", e);
                        setSections(INITIAL_SECTIONS);
                    }
                } else {
                    setSections(INITIAL_SECTIONS);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                setSections(INITIAL_SECTIONS); // Fallback
            });
    }, []);

    // Save Profile
    const handleSave = async () => {
        try {
            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    sections: JSON.stringify(sections),
                    isPublished: true // Auto publish on save for now
                })
            });
            if (res.ok) {
                alert("儲存成功！您的個人頁面已更新。");
            } else {
                throw new Error("Save failed");
            }
        } catch (e) {
            alert("儲存失敗，請稍後再試。");
        }
    };

    // Helper to update specific section
    const updateSection = (id: string, data: Partial<Section>) => {
        setSections(sections.map(s => s.id === id ? { ...s, ...data } as Section : s));
    };

    const addSection = (type: SectionType) => {
        const newSection: Section = {
            id: Date.now().toString(),
            type,
            title: type === "hero" ? "新主視覺" : type === "about" ? "新介紹" : "新區塊",
            // Add default props based on type...
            ...(type === "hero" ? { headline: "標題", subheadline: "副標題", bgImage: "", avatar: "" } : {}),
            ...(type === "about" ? { content: "請輸入內容..." } : {}),
            ...(type === "contact" ? { email: "", lineId: "", bookingLink: "" } : {}),
            ...(type === "products" ? { productIds: [] } : {}),
            ...(type === "testimonials" ? { items: [] } : {}),
        } as Section;

        setSections([...sections, newSection]);
        setSelectedSectionId(newSection.id);
    };

    const removeSection = (id: string) => {
        if (confirm("確定要刪除此區塊嗎？")) {
            setSections(sections.filter(s => s.id !== id));
            if (selectedSectionId === id) setSelectedSectionId(null);
        }
    };

    const activeSection = sections.find(s => s.id === selectedSectionId);

    if (loading) return <div className="p-8 text-center">載入中...</div>;

    return (
        <div className="flex h-[calc(100vh-2rem)] gap-4">
            {/* Left Sidebar: Section List */}
            <div className="w-1/4 min-w-[250px] flex flex-col gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">個人頁面建造器</h1>
                    <p className="text-sm text-muted-foreground">拖放區塊以編排您的一頁式網站。</p>
                </div>

                <Card className="flex-1 overflow-hidden flex flex-col">
                    <CardHeader className="py-3 px-4 bg-slate-50 border-b flex flex-row justify-between items-center">
                        <span className="font-medium text-sm">頁面區塊 (Sections)</span>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="sm" variant="outline"><Plus className="h-3 w-3 mr-1" /> 新增</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>選擇區塊類型</DialogTitle>
                                    <DialogDescription>點擊以新增到您的頁面底部</DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-2 gap-4 py-4">
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => addSection('hero')}>
                                        <ImageIcon className="h-6 w-6" /> 主視覺 (Hero)
                                    </Button>
                                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => addSection('about')}>
                                        <LayoutTemplate className="h-6 w-6" /> 關於我 (Text)
                                    </Button>
                                    {/* Add more types later */}
                                </div>
                            </DialogContent>
                        </Dialog>
                    </CardHeader>
                    <CardContent className="p-2 flex-1 overflow-y-auto space-y-2">
                        {sections.map((section, index) => (
                            <div
                                key={section.id}
                                onClick={() => setSelectedSectionId(section.id)}
                                className={`p-3 rounded-md border text-sm cursor-pointer flex items-center gap-2 group transition-all ${selectedSectionId === section.id ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white hover:bg-slate-50'}`}
                            >
                                <span className="text-muted-foreground w-4 text-center text-xs">{index + 1}</span>
                                <span className="flex-1 font-medium truncate">{section.title || section.type}</span>
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 hover:bg-red-50"
                                    onClick={(e) => { e.stopPropagation(); removeSection(section.id); }}
                                >
                                    <Trash2 className="h-3 w-3" />
                                </Button>
                            </div>
                        ))}
                    </CardContent>
                    <div className="p-3 border-t bg-slate-50">
                        <Button className="w-full" onClick={handleSave}>
                            <Save className="h-4 w-4 mr-2" /> 儲存並發布
                        </Button>
                    </div>
                </Card>
            </div>

            {/* Middle: Editor Area */}
            <div className="flex-1 flex flex-col gap-4">
                <Card className="flex-1 overflow-hidden flex flex-col bg-slate-100/50">
                    <div className="border-b bg-white p-2 flex justify-between items-center px-4">
                        <span className="font-semibold text-sm">
                            {previewMode ? "預覽模式 (Preview)" : "編輯內容 (Edit Content)"}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">PC 預覽</span>
                            <Button size="sm" variant={previewMode ? "secondary" : "ghost"} onClick={() => setPreviewMode(!previewMode)}>
                                <Eye className="h-4 w-4 mr-2" /> {previewMode ? "返回編輯" : "預覽"}
                            </Button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 md:p-8">
                        {previewMode ? (
                            // PREVIEW MODE RENDER
                            <div className="max-w-3xl mx-auto bg-white shadow-lg min-h-screen rounded-lg overflow-hidden">
                                {sections.map(section => (
                                    <div key={section.id}>
                                        {section.type === 'hero' && (
                                            <div className="relative h-80 bg-slate-900 text-white flex flex-col items-center justify-center text-center p-6 bg-cover bg-center" style={{ backgroundImage: `url(${(section as HeroSection).bgImage})` }}>
                                                <div className="absolute inset-0 bg-black/40"></div>
                                                <div className="relative z-10 flex flex-col items-center gap-4">
                                                    <img src={(section as HeroSection).avatar} className="w-24 h-24 rounded-full border-4 border-white shadow-lg" alt="Avatar" />
                                                    <h1 className="text-3xl font-bold">{(section as HeroSection).headline}</h1>
                                                    <p className="text-lg opacity-90">{(section as HeroSection).subheadline}</p>
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'about' && (
                                            <div className="p-8 md:p-12">
                                                <div className="prose max-w-none">
                                                    <h2>{(section as AboutSection).title}</h2>
                                                    <p>{(section as AboutSection).content}</p>
                                                </div>
                                            </div>
                                        )}
                                        {section.type === 'contact' && (
                                            <div className="p-8 bg-slate-50 text-center">
                                                <h2 className="text-2xl font-bold mb-6">{(section as ContactSection).title}</h2>
                                                <div className="flex justify-center gap-4">
                                                    <Button variant="outline">Email</Button>
                                                    <Button className="bg-[#00c300] hover:bg-[#00a300]">LINE: {(section as ContactSection).lineId}</Button>
                                                    <Button>預約諮詢</Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            // EDIT MODE RENDER
                            activeSection ? (
                                <Card className="max-w-2xl mx-auto">
                                    <CardHeader>
                                        <CardTitle>編輯：{activeSection.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid gap-2">
                                            <Label>區塊標題 (僅後台可見)</Label>
                                            <Input
                                                value={activeSection.title}
                                                onChange={(e) => updateSection(activeSection.id, { title: e.target.value })}
                                            />
                                        </div>

                                        {activeSection.type === 'hero' && (
                                            <>
                                                <div className="grid gap-2">
                                                    <Label>主標題</Label>
                                                    <Input
                                                        value={(activeSection as HeroSection).headline}
                                                        onChange={(e) => updateSection(activeSection.id, { headline: e.target.value })}
                                                    />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label>副標題</Label>
                                                    <Input
                                                        value={(activeSection as HeroSection).subheadline}
                                                        onChange={(e) => updateSection(activeSection.id, { subheadline: e.target.value })}
                                                    />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label>背景圖片 URL</Label>
                                                    <Input
                                                        value={(activeSection as HeroSection).bgImage}
                                                        onChange={(e) => updateSection(activeSection.id, { bgImage: e.target.value })}
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {activeSection.type === 'about' && (
                                            <div className="grid gap-2">
                                                <Label>內容</Label>
                                                <Textarea
                                                    className="min-h-[200px]"
                                                    value={(activeSection as AboutSection).content}
                                                    onChange={(e) => updateSection(activeSection.id, { content: e.target.value })}
                                                />
                                            </div>
                                        )}

                                        {activeSection.type === 'contact' && (
                                            <div className="grid gap-2">
                                                <Label>LINE ID</Label>
                                                <Input
                                                    value={(activeSection as ContactSection).lineId}
                                                    onChange={(e) => updateSection(activeSection.id, { lineId: e.target.value })}
                                                />
                                            </div>
                                        )}

                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="flex h-full items-center justify-center text-muted-foreground">
                                    請從左側選擇一個區塊開始編輯
                                </div>
                            )
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
