
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DollarSign, TrendingUp, Users, Calendar } from "lucide-react";

export default function LecturerPerformance() {
    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">講師業績中心</h1>
                    <p className="text-muted-foreground">合作講師：劉映彤 (TW516)</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="gap-2 bg-white">
                        <Calendar className="h-4 w-4" />
                        本月 (2026/01)
                    </Button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">本月個人獎金</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,450</div>
                        <p className="text-xs text-muted-foreground">+20.1% 與上月相比</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">團隊總業績</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231</div>
                        <p className="text-xs text-muted-foreground">+15% 與上月相比</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">轄下學員數</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">29</div>
                        <p className="text-xs text-muted-foreground">本月新增 +2 位</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Transactions */}
            <Card>
                <CardHeader>
                    <CardTitle>近期推廣紀錄</CardTitle>
                    <CardDescription>您的連結與代碼帶來的最新訂單</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>學員姓名</TableHead>
                                <TableHead>購買項目</TableHead>
                                <TableHead>金額</TableHead>
                                <TableHead>狀態</TableHead>
                                <TableHead>獎金預估</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell className="font-medium">張小美</TableCell>
                                <TableCell>火馬年開運大禮包</TableCell>
                                <TableCell>$3,600</TableCell>
                                <TableCell><Badge className="bg-emerald-500">已付款</Badge></TableCell>
                                <TableCell className="text-emerald-600 font-bold">$720</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">陳大文</TableCell>
                                <TableCell>靈魂藍圖諮詢</TableCell>
                                <TableCell>$2,200</TableCell>
                                <TableCell><Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">待付款</Badge></TableCell>
                                <TableCell className="text-slate-400">$440</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-medium">李四端</TableCell>
                                <TableCell>線上課程：業務力</TableCell>
                                <TableCell>$1,500</TableCell>
                                <TableCell><Badge className="bg-emerald-500">已付款</Badge></TableCell>
                                <TableCell className="text-emerald-600 font-bold">$300</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
