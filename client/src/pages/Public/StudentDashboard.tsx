
import { useState } from "react";
import { Link, useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    LayoutDashboard,
    BookOpen,
    ShoppingBag,
    FileText,
    Trophy,
    Sparkles,
    Search,
    ChevronRight,
    ChevronDown,
    PlayCircle,
    Clock,
    CheckCircle2,
    XCircle,
    Eye,
    LogOut,
    MessageSquare,
    ClipboardList,
    Package
} from "lucide-react";

// --- Mock Data ---

const MOCK_USER = {
    name: "劉映彤",
    email: "ela362955@gmail.com",
    avatar: "劉"
};

const MOCK_COURSES = [
    {
        id: 1,
        title: "完全改變 家族派對 六天操練 第1期",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
        description: "歡迎走進《完全改變 家族派對 六天操練》訓練營...",
        type: "限時工作坊",
        status: "Active"
    },
    {
        id: 2,
        title: "潛意識10天操練 第70期",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        description: "歡迎走進《完全改變潛意識10天操練》訓練營...",
        type: "限時工作坊",
        status: "Active"
    },
    {
        id: 3,
        title: "NLP 基礎入門",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
        description: "隨時隨地學習 NLP 基礎技巧，掌握溝通的藝術。",
        type: "錄播線上課",
        status: "Active"
    }
];

const MOCK_ORDERS = [
    { id: "8971", package: "億萬富翁計畫 抵扣使命實體、完全改變", price: "183,000", status: "Completed", date: "2026-01-15" },
    { id: "8954", package: "億萬富翁計畫", price: "228,000", status: "Refunded", date: "2026-01-10" },
    { id: "8882", package: "邁向幸福使命 (實體)", price: "30,000", status: "Completed", date: "2025-12-28" },
    { id: "8430", package: "完全改變 Live版", price: "15,000", status: "Completed", date: "2025-12-05" },
];

const MOCK_QUESTIONNAIRES = [
    { id: 1, name: "第一階段問卷", event: "202402期 講師之路", time: "2024-06-26 16:18:46", status: "Completed" },
    { id: 2, name: "第二階段問卷", event: "202402期 講師之路", time: "2024-06-26 21:28:24", status: "Completed" },
    { id: 3, name: "講師之路課前問卷0626", event: "202402期 講師之路", time: "2024-06-25 09:07:39", status: "Completed" },
    { id: 4, name: "全方位幸福計畫意願調查表", event: "No.1營銷學Live版", time: "-", status: "Closed" },
];

const MOCK_ACHIEVEMENTS = {
    buyers: 0,
    registrations: 0,
    eventRegistrations: 0,
    stats: [
        { label: "活動日期", value: "-" },
        { label: "活動名稱", value: "-" },
        { label: "報名人數", value: "0" },
        { label: "點擊人數", value: "0" },
    ]
};

export default function StudentDashboard() {
    const [activeTab, setActiveTab] = useState("courses");
    const [match, params] = useRoute("/student/dashboard/:tab?");

    // Sync route param with state if needed, simplified for now

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">
            {/* Top Navigation Bar */}
            <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-violet-100 z-50 px-4 md:px-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 font-serif font-bold text-xl">
                        靈域共創局
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-600 font-medium">學員中心</span>
                </div>
                <div className="flex items-center gap-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button className="flex items-center gap-2 text-sm text-slate-600 hover:text-violet-600 transition-colors cursor-pointer outline-none">
                                <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold">
                                    {MOCK_USER.avatar}
                                </div>
                                <span className="hidden md:inline">{MOCK_USER.email}</span>
                                <ChevronDown className="h-4 w-4" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-64 p-2">
                            <DropdownMenuLabel className="font-normal p-3">
                                <div className="flex flex-col gap-1">
                                    <p className="font-bold text-slate-800">{MOCK_USER.name}</p>
                                    <p className="text-sm text-slate-500">{MOCK_USER.email}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <button onClick={() => setActiveTab("orders")} className="w-full flex items-center gap-3">
                                    <ShoppingBag className="h-4 w-4 text-slate-500" />
                                    <span>購買明細</span>
                                </button>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <button onClick={() => setActiveTab("courses")} className="w-full flex items-center gap-3">
                                    <BookOpen className="h-4 w-4 text-slate-500" />
                                    <span>報名的課程</span>
                                </button>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <button onClick={() => setActiveTab("courses")} className="w-full flex items-center gap-3">
                                    <Package className="h-4 w-4 text-slate-500" />
                                    <span>購買但還未使用的</span>
                                </button>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <Link href="/student/consultations" className="w-full flex items-center gap-3">
                                    <MessageSquare className="h-4 w-4 text-slate-500" />
                                    <span>諮詢</span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <button onClick={() => setActiveTab("questionnaires")} className="w-full flex items-center gap-3">
                                    <ClipboardList className="h-4 w-4 text-slate-500" />
                                    <span>問卷表單</span>
                                </button>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3">
                                <button onClick={() => setActiveTab("achievements")} className="w-full flex items-center gap-3">
                                    <Trophy className="h-4 w-4 text-slate-500" />
                                    <span>推廣成就</span>
                                </button>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild className="cursor-pointer py-3 px-3 text-rose-600 focus:text-rose-700">
                                <Link href="/" className="w-full flex items-center gap-3">
                                    <LogOut className="h-4 w-4" />
                                    <span>登出</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">
                        {activeTab === "courses" && "報名的課程"}
                        {activeTab === "orders" && "購買明細"}
                        {activeTab === "questionnaires" && "我的問卷"}
                        {activeTab === "achievements" && "推廣成就"}
                    </span>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
                    {/* Tabs Navigation */}
                    <TabsList className="bg-white p-1 rounded-xl border border-violet-100 shadow-sm w-full md:w-auto flex overflow-x-auto justify-start h-auto">
                        <TabsTrigger value="courses" className="rounded-lg px-6 py-3 data-[state=active]:bg-violet-50 data-[state=active]:text-violet-700 text-slate-500 gap-2">
                            <BookOpen className="h-4 w-4" /> 報名的課程
                        </TabsTrigger>
                        <TabsTrigger value="orders" className="rounded-lg px-6 py-3 data-[state=active]:bg-violet-50 data-[state=active]:text-violet-700 text-slate-500 gap-2">
                            <ShoppingBag className="h-4 w-4" /> 購買明細
                        </TabsTrigger>
                        <TabsTrigger value="questionnaires" className="rounded-lg px-6 py-3 data-[state=active]:bg-violet-50 data-[state=active]:text-violet-700 text-slate-500 gap-2">
                            <FileText className="h-4 w-4" /> 我的問卷
                        </TabsTrigger>
                        <TabsTrigger value="achievements" className="rounded-lg px-6 py-3 data-[state=active]:bg-violet-50 data-[state=active]:text-violet-700 text-slate-500 gap-2">
                            <Trophy className="h-4 w-4" /> 推廣成就
                        </TabsTrigger>
                    </TabsList>

                    {/* Content: Courses */}
                    <TabsContent value="courses" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* 限時工作坊 */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <Sparkles className="h-5 w-5 text-fuchsia-500" />
                                <h2 className="text-2xl font-serif font-bold text-slate-800">限時工作坊</h2>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MOCK_COURSES.filter(c => c.type === "限時工作坊").map(course => (
                                    <CourseCard key={course.id} course={course} />
                                ))}
                            </div>
                        </div>

                        <Separator className="bg-violet-100" />

                        {/* 錄播線上課 */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <PlayCircle className="h-5 w-5 text-violet-500" />
                                <h2 className="text-2xl font-serif font-bold text-slate-800">錄播線上課</h2>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MOCK_COURSES.filter(c => c.type === "錄播線上課").map(course => (
                                    <CourseCard key={course.id} course={course} />
                                ))}
                                {/* Empty State Placeholder for more courses */}
                                <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center hover:border-violet-300 transition-colors cursor-pointer group h-full min-h-[300px]">
                                    <div className="h-12 w-12 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mb-4 group-hover:bg-violet-50 group-hover:text-violet-500">
                                        <Search className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-bold text-slate-600 group-hover:text-violet-600">探索更多課程</h3>
                                    <p className="text-slate-400 text-sm mt-2">瀏覽課程目錄，發現新的學習旅程</p>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* Content: Orders */}
                    <TabsContent value="orders" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Card className="border-violet-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50 border-b border-slate-100">
                                <CardTitle className="font-serif">訂單記錄</CardTitle>
                                <CardDescription>查看您的購買歷史與付款狀態</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">訂單編號</th>
                                                <th className="px-6 py-4 font-medium">方案名稱</th>
                                                <th className="px-6 py-4 font-medium text-right">價格</th>
                                                <th className="px-6 py-4 font-medium text-center">狀態</th>
                                                <th className="px-6 py-4 font-medium text-right">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {MOCK_ORDERS.map((order) => (
                                                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4 text-violet-600 font-medium"># {order.id}</td>
                                                    <td className="px-6 py-4 font-medium text-slate-800">{order.package}</td>
                                                    <td className="px-6 py-4 text-right font-mono text-slate-600">NT$ {order.price}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        <Badge variant={order.status === "Completed" ? "default" : "destructive"}
                                                            className={order.status === "Completed" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 shadow-none border-0" : "bg-rose-100 text-rose-700 hover:bg-rose-200 shadow-none border-0"}>
                                                            {order.status === "Completed" ? "已付款" : "已退款"}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-violet-600">
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Content: Questionnaires */}
                    <TabsContent value="questionnaires" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Card className="border-violet-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50 border-b border-slate-100">
                                <CardTitle className="font-serif">我的問卷</CardTitle>
                                <CardDescription>填寫或查看您的課程回饋問卷</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">問卷名稱</th>
                                                <th className="px-6 py-4 font-medium">活動場次</th>
                                                <th className="px-6 py-4 font-medium">填寫時間</th>
                                                <th className="px-6 py-4 font-medium text-right">狀態</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {MOCK_QUESTIONNAIRES.map((q) => (
                                                <tr key={q.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4 font-medium text-violet-600">{q.name}</td>
                                                    <td className="px-6 py-4 text-slate-600">{q.event}</td>
                                                    <td className="px-6 py-4 text-slate-500 font-mono text-xs">{q.time}</td>
                                                    <td className="px-6 py-4 text-right">
                                                        {q.status === "Completed" ? (
                                                            <Button size="sm" variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 h-8">
                                                                查看問卷
                                                            </Button>
                                                        ) : (
                                                            <span className="text-slate-400 text-xs">時間已截止</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Content: Achievements */}
                    <TabsContent value="achievements" className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard icon={<ShoppingBag />} label="購買人數" value="0" />
                            <StatCard icon={<FileText />} label="註冊人數" value="0" />
                            <StatCard icon={<BookOpen />} label="活動報名人數" value="0" />
                        </div>

                        {/* Performance Table */}
                        <Card className="border-violet-100 shadow-sm">
                            <CardHeader>
                                <CardTitle className="font-serif text-lg">活動推廣成效</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-emerald-50/50 rounded-lg p-8 text-center border border-emerald-100">
                                    <div className="grid grid-cols-4 gap-4 text-center">
                                        {MOCK_ACHIEVEMENTS.stats.map((stat, idx) => (
                                            <div key={idx} className="flex flex-col gap-2">
                                                <span className="text-xs font-bold text-emerald-800/60 uppercase tracking-widest">{stat.label}</span>
                                                <span className="font-mono text-emerald-900 font-bold">{stat.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-violet-100 shadow-sm">
                            <CardHeader>
                                <CardTitle className="font-serif text-lg">方案推廣成效</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-slate-50 rounded-lg p-8 text-center text-slate-400 text-sm">
                                    尚無推廣數據
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                </Tabs>
            </div>
        </div>
    );
}

function CourseCard({ course }: { course: any }) {
    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-violet-100 transition-all duration-300 hover:-translate-y-1">
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-violet-700 shadow-sm">
                    {course.type}
                </div>
            </div>
            <div className="p-6 space-y-4">
                <h3 className="font-bold text-lg text-slate-800 line-clamp-2 leading-tight group-hover:text-violet-700 transition-colors">
                    {course.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-2">
                    {course.description}
                </p>
                <div className="pt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> 進行中
                    </span>
                    <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-emerald-200 shadow-md">
                        觀看 (View)
                    </Button>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <Card className="border-slate-100 shadow-sm hover:border-violet-200 transition-colors group">
            <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-slate-50 group-hover:bg-violet-50 text-slate-400 group-hover:text-violet-600 flex items-center justify-center transition-colors">
                    {/* Clone icon with bigger size */}
                    <div className="h-8 w-8 [&>svg]:h-8 [&>svg]:w-8">{icon}</div>
                </div>
                <div>
                    <div className="text-sm font-medium text-slate-500 mb-1">{label}</div>
                    <div className="text-4xl font-bold text-slate-800 group-hover:text-violet-600 transition-colors font-serif">{value}</div>
                </div>
            </CardContent>
        </Card>
    );
}
