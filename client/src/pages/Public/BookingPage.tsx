
import { useState, useEffect } from "react";
import { useRoute, useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sparkles, Ticket, Lock, CheckCircle2, User, ChevronDown, List, ScrollText, ShoppingBag, MessageSquare, LogOut, Trophy } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock Event Data (Updated to match screenshot style)
const MOCK_EVENT = {
    id: 1,
    title: "靈魂不迷路講座",
    subTitle: "2026/1月22號 / 09:00~10:30",
    description: "在這場講座中，劉映彤老師將帶領你探索內在的指引系統，找回靈魂的方向感。運用潛意識的力量，創造全方位成功的人生。",
    dateRange: "2026-01-22",
    dateDescription: "2026/01/22 (四)",
    timeDescription: "08:45 開放入場\n09:00 講座開始\n10:30 講座結束",
    location: "Zoom 線上會議室",
    locationNote: "上課連結將於講座前一天寄送至您的信箱，請留意查收。",
    requiredProductId: 101,
    requiredProductName: "NLP 基礎課程",
    imageUrl: "https://live.staticflickr.com/65535/55007963304_56ec2e10e4_b.jpg", // Using the same image for now
};

// Mock User Data
const MOCK_USER = {
    name: "劉映彤",
    email: "ela362955@gmail.com"
};

export default function BookingPage() {
    const [, params] = useRoute("/events/:id/book");
    const [location, setLocation] = useLocation();

    // State
    const [isChecking, setIsChecking] = useState(true);
    const [hasPurchased, setHasPurchased] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        // Mock checking purchase history
        const checkPurchase = async () => {
            setTimeout(() => {
                const urlParams = new URLSearchParams(window.location.search);
                const isPurchased = urlParams.get("purchased") === "true";

                setHasPurchased(isPurchased);
                setIsChecking(false);
            }, 800);
        };
        checkPurchase();
    }, []);

    const handleRegister = () => {
        setIsSubmitting(true);
        // Simulate API submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            alert("報名成功！(Mock)");
        }, 1000);
    };

    if (isChecking) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center">
                <div className="animate-pulse rounded-full h-12 w-12 bg-violet-200 mx-auto mb-4 flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-violet-600 animate-spin-slow" />
                </div>
                <p className="text-slate-500 font-serif tracking-wider">正在連結靈魂資料庫...</p>
            </div>
        </div>;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7]"> {/* Soul Cream background */}
            {/* Header */}
            <header className="border-b border-violet-100 bg-white/80 backdrop-blur-md sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-serif text-lg tracking-wide">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold">
                            靈域共創局
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className="text-slate-600 text-sm">活動預約系統</span>
                    </div>

                    {/* User Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="text-xs md:text-sm text-slate-500 font-light flex items-center gap-2 hover:bg-violet-50 hover:text-violet-700 transition-colors">
                                <div className="h-6 w-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-xs">
                                    {MOCK_USER.name[0]}
                                </div>
                                <span className="hidden md:inline">{MOCK_USER.email}</span>
                                <ChevronDown className="h-3 w-3 opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium leading-none">{MOCK_USER.name}</p>
                                    <p className="text-xs leading-none text-muted-foreground">{MOCK_USER.email}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <Link href="/student/dashboard/orders">
                                <DropdownMenuItem className="cursor-pointer">
                                    <List className="mr-2 h-4 w-4" /> 購買明細
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/student/dashboard/courses">
                                <DropdownMenuItem className="cursor-pointer">
                                    <Ticket className="mr-2 h-4 w-4" /> 報名的課程
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/student/dashboard/courses">
                                <DropdownMenuItem className="cursor-pointer">
                                    <ShoppingBag className="mr-2 h-4 w-4" /> 購買但還未使用的
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/student/dashboard/courses">
                                <DropdownMenuItem className="cursor-pointer">
                                    <MessageSquare className="mr-2 h-4 w-4" /> 諮詢
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/student/dashboard/questionnaires">
                                <DropdownMenuItem className="cursor-pointer">
                                    <ScrollText className="mr-2 h-4 w-4" /> 問卷表單
                                </DropdownMenuItem>
                            </Link>
                            <Link href="/student/dashboard/achievements">
                                <DropdownMenuItem className="cursor-pointer">
                                    <Trophy className="mr-2 h-4 w-4" /> 推廣成就
                                </DropdownMenuItem>
                            </Link>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600 cursor-pointer">
                                <LogOut className="mr-2 h-4 w-4" /> 登出
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>

            <main className="max-w-6xl mx-auto p-4 md:p-8 grid md:grid-cols-3 gap-8 md:gap-12">
                {/* Left Column: Event Content */}
                <div className="md:col-span-2 space-y-8 animate-fade-in-up">
                    {/* Header Title */}
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold mb-3 tracking-wider">
                            WORKSHOP
                        </div>
                        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight mb-2">
                            {MOCK_EVENT.title}
                        </h1>
                        <p className="text-violet-600/80 font-medium text-lg font-serif italic">
                            {MOCK_EVENT.subTitle}
                        </p>
                    </div>

                    {/* Main Image */}
                    <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-violet-100/50 ring-1 ring-black/5">
                        <img
                            src={MOCK_EVENT.imageUrl}
                            alt="Event Banner"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                        />
                    </div>

                    {/* Info List - Clean Minimalist Style */}
                    <div className="space-y-8 pt-4">
                        <div className="prose prose-slate max-w-none">
                            <h3 className="font-serif text-xl text-slate-800 mb-4 flex items-center gap-2">
                                <Sparkles className="h-4 w-4 text-violet-400" />
                                關於這場講座
                            </h3>
                            <p className="leading-relaxed text-slate-600 text-lg">
                                {MOCK_EVENT.description}
                            </p>
                        </div>

                        {/* Reordered Grid: Date|Location, Time|Reminder */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <EventInfoItem label="日期" value={MOCK_EVENT.dateDescription} />
                            <EventInfoItem label="地點" value={MOCK_EVENT.location} />
                            <EventInfoItem label="時間" value={MOCK_EVENT.timeDescription} />
                            <EventInfoItem label="提醒" value={MOCK_EVENT.locationNote} />
                        </div>
                    </div>
                </div>

                {/* Right Column: Sticky Action Card */}
                <div className="md:col-span-1 relative z-10">
                    <div className="sticky top-24">
                        <div className="bg-white rounded-2xl shadow-xl shadow-violet-100/50 ring-1 ring-black/5 overflow-hidden">
                            {/* Decorative Top Pattern */}
                            <div className="h-2 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-rose-300" />

                            <div className="p-6 md:p-8 space-y-6">
                                {/* User Status */}
                                <div className="text-center space-y-1">
                                    <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">Attendee</div>
                                    <h3 className="font-serif font-bold text-xl text-slate-900">
                                        {MOCK_USER.name}
                                    </h3>
                                    <p className="text-slate-500 text-sm font-light">{MOCK_USER.email}</p>
                                </div>

                                <Separator className="bg-slate-100" />

                                {/* Status & Actions */}
                                <div className="py-2">
                                    {hasPurchased ? (
                                        // ✅ Purchased State
                                        <div className="space-y-6">
                                            <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-center">
                                                <div className="mx-auto w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mb-2 text-emerald-600">
                                                    <CheckCircle2 className="h-6 w-6" />
                                                </div>
                                                <h4 className="font-bold text-emerald-800">符合參加資格</h4>
                                                <p className="text-xs text-emerald-600 mt-1">您已擁有此課程的入場券</p>
                                            </div>

                                            <div className="space-y-3">
                                                <Button
                                                    className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white font-medium h-12 rounded-xl shadow-lg shadow-violet-200 transition-all hover:scale-[1.02]"
                                                    onClick={handleRegister}
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? "報名處理中..." : "立即報名參加"}
                                                </Button>
                                                <Button variant="outline" className="w-full border-slate-200 text-slate-600 hover:bg-slate-50 h-12 rounded-xl">
                                                    分享給朋友
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        // 🔒 Not Purchased State
                                        <div className="space-y-6">
                                            <div className="bg-rose-50/50 border border-rose-100 rounded-xl p-4 text-center">
                                                <div className="mx-auto w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center mb-2 text-rose-500">
                                                    <Lock className="h-5 w-5" />
                                                </div>
                                                <h4 className="font-bold text-rose-800">尚未取得入場券</h4>
                                                <p className="text-xs text-rose-600 mt-1">此為限定講座，需先購買相關課程</p>
                                            </div>

                                            <div className="space-y-3">
                                                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium h-12 rounded-xl shadow-lg transition-all hover:scale-[1.02]">
                                                    購買課程 (Buy Ticket)
                                                </Button>
                                                <div className="text-center">
                                                    <a href="?purchased=true" className="text-xs text-slate-400 hover:text-violet-500 underline decoration-dotted transition-colors">
                                                        [開發模式] 模擬已購買
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Card Footer */}
                            <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
                                <span className="text-xs text-slate-400 font-light flex items-center justify-center gap-1">
                                    <Ticket className="h-3 w-3" />
                                    我的票券匣 My Tickets
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-20 py-8 text-center border-t border-slate-100 bg-white">
                <p className="text-slate-400 text-xs font-light tracking-wide">
                    © 2026 Soul Realm Co-creation Bureau. All rights reserved.
                </p>
            </footer>
        </div>
    );
}

function EventInfoItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex flex-col gap-1 p-4 rounded-lg bg-white border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-violet-600 uppercase tracking-wider">{label}</span>
            <span className="text-slate-700 font-medium whitespace-pre-line text-sm">{value}</span>
        </div>
    )
}
