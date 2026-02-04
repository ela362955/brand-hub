import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, FileText } from "lucide-react";

// --- Mock Data ---

const MOCK_QUESTIONNAIRES = [
    { id: 1, name: "第一階段問卷", event: "202402期 講師之路", time: "2024-06-26 16:18:46", status: "Completed" },
    { id: 2, name: "第二階段問卷", event: "202402期 講師之路", time: "2024-06-26 21:28:24", status: "Completed" },
    { id: 3, name: "講師之路課前問卷0626", event: "202402期 講師之路", time: "2024-06-25 09:07:39", status: "Completed" },
    { id: 4, name: "全方位幸福計畫意願調查表", event: "No.1營銷學Live版", time: "-", status: "Closed" },
];

export default function QuestionnairesPage() {
    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">我的問卷</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        我的問卷
                    </h1>
                    <p className="text-slate-600">填寫或查看您的課程回饋問卷</p>
                </div>

                {/* Questionnaires Table */}
                <Card className="border-violet-100 shadow-sm overflow-hidden">
                    <CardHeader className="bg-slate-50 border-b border-slate-100">
                        <CardTitle className="font-serif flex items-center gap-2">
                            <FileText className="h-5 w-5 text-violet-500" />
                            問卷列表
                        </CardTitle>
                        <CardDescription>您的所有問卷記錄</CardDescription>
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
            </div>
        </div>
    );
}
