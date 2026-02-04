
import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Copy, Users, Calendar, MapPin, ExternalLink, Trophy } from "lucide-react";

// Mock Data for Event
const MOCK_EVENT = {
    id: 1,
    title: "靈魂不迷路講座",
    description: "在這場講座中，劉映彤老師將帶領你探索內在的指引系統，找回靈魂的方向感...",
    date: "2026-01-22",
    startTime: "09:00",
    endTime: "10:30",
    location: "Zoom 線上會議",
    status: "Open",
    totalSignups: 279,
    marketingLink: "https://students.sales-no1.com/event.php?seq=1881",
    deadline: "2026-01-22 08:30:00",
    limit: "(不限)",
    imageUrl: "https://live.staticflickr.com/65535/55007963304_56ec2e10e4_b.jpg",
    locationNote: "此課程使用zoom研討會模式進行，上課連結將於課程一天前寄到您的信箱"
};

// Mock Enrollment Data
const MOCK_ENROLLMENTS = [
    { id: 1, name: "陳小美", email: "may@example.com", status: "Registered", date: "2026-01-20", referrer: "Tw516" },
    { id: 2, name: "王大明", email: "wang@example.com", status: "Attended", date: "2026-01-19", referrer: "Kathy" },
];

const MOCK_MY_STUDENTS = [
    { name: "陳瑞珍(南服願)", count: 29 },
    { name: "張小可(核)", count: 21 },
    { name: "祝依蓓(南專員)", count: 15 },
    { name: "郭沛琪(南核)", count: 14 },
    { name: "李欣(南核)", count: 14 },
    { name: "陳時霖(北核)", count: 14 },
];

const MOCK_CODE_RANKING = [
    { code: "SP685", count: 12 },
    { code: "TW541", count: 6 },
    { code: "TW469", count: 5 },
    { code: "TW608", count: 2 },
];

export default function EventDetail() {
    const { id } = useParams();
    // In real app, fetch event by id
    const event = MOCK_EVENT;

    // Simulate user ID for ref link
    const currentUserId = "Tw516";

    // Logic: In Dev, point to local booking page. In Prod, point to PHP legacy site (or new site later)
    const isDev = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    // For local testing, we construct the link to our new React route
    // For production (mock), we keep the old link or update it
    const promotionLink = isDev
        ? `${window.location.origin}/events/${event.id}/book?code=${currentUserId}`
        : `${event.marketingLink}&code=${currentUserId}`;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(promotionLink);
        alert("推廣連結已複製！");
    };

    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            {/* Breadcrumb / Header */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Link href="/admin/calendar" className="hover:text-primary">行事曆</Link>
                <span>&gt;</span>
                <span>課程詳情</span>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Left Column: Event Info */}
                <div className="flex-1 flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <Badge variant={event.status === 'Open' ? 'default' : 'secondary'} className="mb-2">
                                        {event.status === 'Open' ? '報名中' : '已結束'}
                                    </Badge>
                                    <CardTitle className="text-2xl leading-tight text-slate-800">
                                        {event.title}
                                    </CardTitle>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col gap-3 text-sm">
                                <div className="flex items-center gap-3 text-slate-600">
                                    <Calendar className="h-4 w-4" />
                                    <span>活動日期：{event.date} ({event.startTime} - {event.endTime})</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-600">
                                    <MapPin className="h-4 w-4" />
                                    <span>活動地點：{event.location}</span>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-lg border text-sm text-slate-600 leading-relaxed">
                                <h4 className="font-semibold text-slate-900 mb-2">活動說明</h4>
                                <p>{event.description}</p>
                            </div>

                            {/* Detailed Info Table */}
                            <div className="border rounded-lg overflow-hidden text-sm">
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">主辦區域</div>
                                    <div className="p-3 bg-white flex-1">?</div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">日期說明</div>
                                    <div className="p-3 bg-white flex-1">{event.date}</div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">時間說明</div>
                                    <div className="p-3 bg-white flex-1">
                                        課程時間：{event.startTime} - {event.endTime}<br />
                                        (19:00 開放入場)
                                    </div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">活動地點</div>
                                    <div className="p-3 bg-white flex-1">{event.location}</div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">活動提醒</div>
                                    <div className="p-3 bg-white flex-1 text-slate-700">{event.locationNote}</div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">人數限制</div>
                                    <div className="p-3 bg-white flex-1">{event.limit}</div>
                                </div>
                                <div className="flex border-b">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0">報名截止</div>
                                    <div className="p-3 bg-white flex-1">{event.deadline}</div>
                                </div>
                                <div className="flex">
                                    <div className="w-32 bg-slate-50 p-3 font-medium text-slate-600 border-r shrink-0 flex items-center">活動圖檔</div>
                                    <div className="p-3 bg-white flex-1 text-blue-600 underline truncate">{event.imageUrl}</div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h4 className="font-semibold text-sm">活動推廣 (Marketing)</h4>
                                <div className="flex gap-2">
                                    <div className="bg-slate-100 border rounded px-3 py-2 text-xs font-mono flex-1 truncate text-slate-600 flex items-center">
                                        {promotionLink}
                                    </div>
                                    <Button variant="outline" size="sm" onClick={handleCopyLink}>
                                        <Copy className="h-4 w-4 mr-2" /> 複製
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => window.open(promotionLink, '_blank')}>
                                        <ExternalLink className="h-4 w-4" />
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    這是您的專屬推廣連結 (目前設定為本機測試連結)，點擊右側箭頭可直接測試報名頁面。
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Enrollment List */}
                    <Card>
                        <CardHeader>
                            <CardTitle>學員報名名單</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="all">
                                <TabsList className="mb-4">
                                    <TabsTrigger value="all">所有名單</TabsTrigger>
                                    <TabsTrigger value="registered">已報名</TabsTrigger>
                                    <TabsTrigger value="attended">已簽到</TabsTrigger>
                                </TabsList>
                                <TabsContent value="all">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>姓名</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>推薦人</TableHead>
                                                <TableHead>狀態</TableHead>
                                                <TableHead>報名日期</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {MOCK_ENROLLMENTS.map((enrollment) => (
                                                <TableRow key={enrollment.id}>
                                                    <TableCell className="font-medium">{enrollment.name}</TableCell>
                                                    <TableCell>{enrollment.email}</TableCell>
                                                    <TableCell>
                                                        {enrollment.referrer ? <Badge variant="outline">{enrollment.referrer}</Badge> : '-'}
                                                    </TableCell>
                                                    <TableCell>
                                                        {enrollment.status}
                                                    </TableCell>
                                                    <TableCell>{enrollment.date}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Stats & Leaderboard */}
                <div className="w-full md:w-80 flex flex-col gap-6">
                    {/* Total Signups Card */}
                    <Card className="bg-white border-blue-100 shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
                                <Users className="h-4 w-4" /> 總報名人數
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold text-slate-900">{event.totalSignups} <span className="text-lg font-normal text-slate-500">人</span></div>
                            <div className="mt-4 flex flex-col gap-2">
                                <Button className="w-full bg-blue-600 hover:bg-blue-700">檢視名單</Button>
                                <Button variant="outline" className="w-full">匯出 CSV</Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* My Students Leaderboard */}
                    <Card>
                        <CardHeader className="pb-3 border-b bg-green-50/50">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-green-700">
                                <MapPin className="h-4 w-4" />
                                我的學生
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 p-0">
                            <div className="divide-y max-h-[300px] overflow-y-auto">
                                {MOCK_MY_STUDENTS.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between py-3 px-4 hover:bg-slate-50">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-mono text-slate-400 w-4">{index + 1}</span>
                                            <span className="text-sm font-medium text-blue-600">{item.name}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">{item.count}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Code Ranking */}
                    <Card>
                        <CardHeader className="pb-3 border-b bg-slate-50/50">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                                <Trophy className="h-4 w-4 text-yellow-500" />
                                CODE排名：最多推廣
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4 p-0">
                            <div className="divide-y max-h-[300px] overflow-y-auto">
                                {MOCK_CODE_RANKING.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between py-3 px-4 hover:bg-slate-50">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-mono text-slate-400 w-4">{index + 1}</span>
                                            <span className="text-sm font-medium text-slate-700">code = {item.code}</span>
                                        </div>
                                        <span className="text-sm font-bold text-slate-900">{item.count}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 text-center border-t">
                                <Button variant="link" size="sm" className="text-xs text-muted-foreground h-auto p-0">
                                    查看全部排名
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
