
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Save, Eye } from "lucide-react";

export default function PersonalPageEditor() {
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            alert("更新已儲存！");
        }, 1000);
    };

    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">個人頁面設定</h1>
                    <p className="text-muted-foreground">在此編輯您的專屬講師頁面內容，這些資訊將公開顯示。</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Eye className="h-4 w-4" />
                        預覽頁面
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving} className="gap-2">
                        <Save className="h-4 w-4" />
                        {isSaving ? "儲存中..." : "儲存變更"}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Visual Preview / Sidebar settings */}
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>個人頭像 (Avatar)</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4">
                            <div className="w-32 h-32 rounded-full bg-slate-200 border-4 border-white shadow-lg overflow-hidden relative group cursor-pointer">
                                <img src="https://github.com/shadcn.png" alt="Avatar" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Upload className="text-white h-6 w-6" />
                                </div>
                            </div>
                            <Button variant="outline" size="sm" className="w-full">更換照片</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>網址設定 (URL)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Label>專屬連結</Label>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-slate-100 p-2 rounded">
                                <span>mirror-crown.com/teacher/</span>
                                <span className="font-bold text-slate-900">tw516</span>
                            </div>
                            <p className="text-xs text-muted-foreground">您的專屬 ID 無法更改</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Editor */}
                <div className="md:col-span-2">
                    <Tabs defaultValue="basic" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="basic">基本資訊</TabsTrigger>
                            <TabsTrigger value="content">詳細介紹</TabsTrigger>
                        </TabsList>

                        <TabsContent value="basic" className="mt-4 space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>基本資料</CardTitle>
                                    <CardDescription>顯示在頁面頂部的核心資訊</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="displayName">顯示名稱</Label>
                                        <Input id="displayName" defaultValue="劉映彤" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="title">專業頭銜</Label>
                                        <Input id="title" defaultValue="資深靈魂療癒師 / 語斷師" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="shortBio">簡短介紹 (Slogan)</Label>
                                        <Textarea id="shortBio" defaultValue="用靈魂的語言，解讀你的人生藍圖。" />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="content" className="mt-4 space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>關於我 (About)</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Textarea className="min-h-[300px]" placeholder="在此撰寫您的詳細經歷、故事與服務理念..."
                                        defaultValue={`大家好，我是映彤。\n\n在接觸身心靈領域之前，我曾經...`}
                                    />
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
