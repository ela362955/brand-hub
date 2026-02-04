
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Laptop, CalendarDays, CreditCard, Users, FileText, CalendarCheck } from "lucide-react";

const features = [
    {
        title: "品牌網站 (Brand Website)",
        desc: "快速建立專業的品牌形象",
        icon: Laptop,
        color: "bg-indigo-100 text-indigo-600",
        content: (
            <div className="flex flex-col gap-2 mt-2">
                <div className="h-24 bg-slate-100 rounded-md flex items-center justify-center p-2">
                    <div className="grid grid-cols-2 gap-2 w-full h-full opacity-50">
                        <div className="bg-slate-300 rounded h-full"></div>
                        <div className="flex flex-col gap-1">
                            <div className="bg-slate-300 h-2 rounded w-full"></div>
                            <div className="bg-slate-300 h-2 rounded w-2/3"></div>
                            <div className="bg-indigo-300 h-6 rounded w-full mt-auto"></div>
                        </div>
                    </div>
                </div>
            </div>
        ),
        action: "前往設定"
    },
    {
        title: "活動預約 (Booking)",
        desc: "24 小時接受線上預約報名",
        icon: CalendarCheck,
        color: "bg-amber-100 text-amber-600",
        content: (
            <div className="flex items-center justify-between gap-2 mt-4 p-3 bg-slate-50 rounded-lg">
                <div className="flex gap-2">
                    <div className="h-10 w-10 bg-slate-200 rounded-full flex-shrink-0"></div>
                    <div>
                        <div className="text-xs text-muted-foreground">12/21 2位</div>
                        <div className="text-xs text-muted-foreground">12/25 1位</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-lg font-bold text-indigo-600">$2,200</div>
                    <Button size="sm" className="h-6 text-xs bg-indigo-600 mt-1">預約</Button>
                </div>
            </div>
        ),
        action: "管理預約"
    },
    {
        title: "近期行事曆 (Calendar)",
        desc: "未來會有那些活動？一目瞭然",
        icon: CalendarDays,
        color: "bg-sky-100 text-sky-600",
        content: (
            <div className="mt-2 text-center p-4 bg-slate-800 rounded-lg text-white relative overflow-hidden">
                <div className="absolute top-2 right-2 bg-white text-slate-800 rounded p-1 text-xs font-bold shadow">31</div>
                <div className="grid grid-cols-7 gap-1 opacity-50">
                    {[...Array(21)].map((_, i) => (
                        <div key={i} className="h-1 w-full bg-slate-500 rounded-full"></div>
                    ))}
                </div>
                <div className="mt-4 text-sm font-medium">查看 10 月行程</div>
            </div>
        ),
        action: "查看行事曆"
    },
    {
        title: "報名表單 (Forms)",
        desc: "客製化表單，蒐集報名資料",
        icon: FileText,
        color: "bg-rose-100 text-rose-600",
        content: (
            <div className="mt-2 p-4 bg-white border rounded-lg shadow-sm w-3/4 mx-auto rotate-[-2deg]">
                <div className="h-2 w-1/3 bg-slate-200 rounded mb-2"></div>
                <div className="h-8 w-full border rounded-md mb-2"></div>
                <Button className="w-full h-8 text-xs bg-indigo-600">送出</Button>
            </div>
        ),
        action: "建立表單"
    },
    {
        title: "線上金流 (Payments)",
        desc: "收退款全面線上化、自動化",
        icon: CreditCard,
        color: "bg-emerald-100 text-emerald-600",
        content: (
            <div className="mt-2 flex flex-col gap-2">
                <div className="flex items-center gap-2 bg-white border p-2 rounded-full shadow-sm">
                    <div className="w-6 h-4 bg-blue-500 rounded"></div>
                    <span className="text-xs font-medium">信用卡</span>
                </div>
                <div className="flex items-center gap-2 bg-white border p-2 rounded-full shadow-sm ml-4">
                    <div className="w-6 h-4 bg-orange-500 rounded"></div>
                    <span className="text-xs font-medium">ATM 轉帳</span>
                </div>
                <div className="flex items-center gap-2 bg-white border p-2 rounded-full shadow-sm">
                    <div className="w-6 h-4 bg-green-500 rounded"></div>
                    <span className="text-xs font-medium">超商代碼</span>
                </div>
            </div>
        ),
        action: "金流設定"
    },
    {
        title: "會員名單 (Members)",
        desc: "自動蒐集訂購過的會員資料",
        icon: Users,
        color: "bg-purple-100 text-purple-600",
        content: (
            <div className="mt-2 bg-white p-3 rounded-lg shadow-sm border relative">
                <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 bg-slate-200 rounded-full"></div>
                    <div>
                        <div className="h-2 w-20 bg-slate-200 rounded mb-1"></div>
                        <div className="h-2 w-12 bg-slate-200 rounded"></div>
                    </div>
                    <div className="ml-auto text-lg font-bold">$25,000</div>
                </div>
                <div className="space-y-2">
                    <div className="h-2 w-full bg-indigo-100 rounded-full"></div>
                    <div className="h-2 w-full bg-indigo-100 rounded-full"></div>
                    <div className="h-2 w-2/3 bg-indigo-100 rounded-full"></div>
                </div>
            </div>
        ),
        action: "查看會員"
    },
];

export default function AdminFeatures() {
    return (
        <div className="p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div className="mb-8 text-center md:text-left">
                <h1 className="text-3xl font-bold tracking-tight">功能服務中心</h1>
                <p className="text-muted-foreground mt-2">選擇您想要啟用的模組與服務</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, i) => (
                    <Card key={i} className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col">
                        <CardHeader className="flex flex-col items-center text-center pb-2 pt-8">
                            <div className={`h-16 w-16 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-xl">{feature.title}</CardTitle>
                            <CardDescription>{feature.desc}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 flex items-center justify-center p-6 bg-slate-50/50 mt-4 border-t border-b">
                            {feature.content}
                        </CardContent>
                        <CardFooter className="pt-6 pb-6 justify-center">
                            <Button variant="outline" className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800">{feature.action}</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
