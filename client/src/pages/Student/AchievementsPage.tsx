import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, ShoppingBag, FileText, BookOpen, Trophy } from "lucide-react";

// --- Mock Data ---

const MOCK_ACHIEVEMENTS = {
    stats: [
        { label: "活動日期", value: "-" },
        { label: "活動名稱", value: "-" },
        { label: "報名人數", value: "0" },
        { label: "點擊人數", value: "0" },
    ]
};

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <Card className="border-slate-100 shadow-sm hover:border-violet-200 transition-colors group">
            <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-slate-50 group-hover:bg-violet-50 text-slate-400 group-hover:text-violet-600 flex items-center justify-center transition-colors">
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

export default function AchievementsPage() {
    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">推廣成就</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        推廣成就
                    </h1>
                    <p className="text-slate-600">查看您的推廣成效與夥伴成就</p>
                </div>

                <div className="space-y-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard icon={<ShoppingBag />} label="購買人數" value="0" />
                        <StatCard icon={<FileText />} label="註冊人數" value="0" />
                        <StatCard icon={<BookOpen />} label="活動報名人數" value="0" />
                    </div>

                    {/* Performance Table */}
                    <Card className="border-violet-100 shadow-sm">
                        <CardHeader>
                            <CardTitle className="font-serif text-lg flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-amber-500" />
                                活動推廣成效
                            </CardTitle>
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
                </div>
            </div>
        </div>
    );
}
