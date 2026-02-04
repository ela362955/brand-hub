
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";

// Mock Data with Colors (In real app, fetch from LecturerProfile.themeColor)
const MOCK_EVENTS = [
    { id: 1, title: "AI 業務力 - 台北場", date: "2026-01-25", time: "14:00", lecturer: "Kathy", color: "bg-rose-100 text-rose-700 border-rose-200" },
    { id: 2, title: "靈魂溝通初階", date: "2026-01-28", time: "19:00", lecturer: "Tw516", color: "bg-violet-100 text-violet-700 border-violet-200" },
    { id: 3, title: "每週團隊會議", date: "2026-01-26", time: "10:00", lecturer: "Admin", color: "bg-slate-100 text-slate-700 border-slate-200" },
    { id: 1, title: "靈魂不迷路講座", date: "2026-01-22", time: "09:00", lecturer: "Tw516", color: "bg-violet-100 text-violet-700 border-violet-200" },
];

const LECTURER_COLORS = {
    "Kathy": "bg-rose-500",
    "Tw516": "bg-violet-500",
    "Admin": "bg-slate-500"
};

export default function SharedCalendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState(MOCK_EVENTS);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: "", time: "14:00", description: "", lecturer: "Kathy" }); // Default to Kathy for demo

    // Calendar Logic (Simplified)
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDateClick = (day: number) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        setSelectedDate(dateStr);
        setIsDialogOpen(true);
    };

    const handleAddEvent = () => {
        if (selectedDate) {
            // Basic conflict check
            const conflict = events.find(e => e.date === selectedDate && e.time === newEvent.time);
            if (conflict) {
                if (!confirm(`警告：${conflict.lecturer} 在同一時間已經有「${conflict.title}」了。\n確定要繼續安排嗎？`)) {
                    return;
                }
            }

            // Assign color based on lecturer (Mock logic)
            let colorClass = "bg-slate-100 text-slate-700 border-slate-200";
            if (newEvent.lecturer === "Kathy") colorClass = "bg-rose-100 text-rose-700 border-rose-200";
            if (newEvent.lecturer === "Tw516") colorClass = "bg-violet-100 text-violet-700 border-violet-200";

            setEvents([...events, {
                id: Date.now(),
                title: newEvent.title,
                date: selectedDate,
                time: newEvent.time,
                lecturer: newEvent.lecturer,
                color: colorClass
            }]);
            setIsDialogOpen(false);
            setNewEvent({ title: "", time: "14:00", description: "", lecturer: "Kathy" });
        }
    };

    const getEventsForDay = (day: number) => {
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return events.filter(e => e.date === dateStr);
    };

    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">共用行事曆 (Shared Calendar)</h1>
                    <p className="text-muted-foreground">協調開課時間，避免撞期。</p>
                </div>
                {/* Legend */}
                <Card className="p-3 shadow-none bg-white/50">
                    <div className="text-xs font-medium mb-2 text-muted-foreground">講師代表色</div>
                    <div className="flex gap-3 text-sm">
                        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-rose-500"></div> Kathy</div>
                        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-violet-500"></div> Tw516</div>
                        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-slate-500"></div> Admin</div>
                    </div>
                </Card>
            </div>

            <Card className="max-w-4xl mx-auto w-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" onClick={handlePrevMonth}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <CardTitle className="text-xl">
                            {currentDate.getFullYear()} 年 {currentDate.getMonth() + 1} 月
                        </CardTitle>
                        <Button variant="outline" size="icon" onClick={handleNextMonth}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button onClick={() => handleDateClick(new Date().getDate())} className="gap-2">
                        <Plus className="h-4 w-4" /> 新增活動
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-lg overflow-hidden border border-slate-200 text-center text-sm font-medium">
                        {["日", "一", "二", "三", "四", "五", "六"].map((day) => (
                            <div key={day} className="bg-slate-50 py-2 text-slate-500">{day}</div>
                        ))}

                        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                            <div key={`empty-${i}`} className="bg-white min-h-[100px]" />
                        ))}

                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const dayEvents = getEventsForDay(day);
                            const isToday = new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();

                            return (
                                <div
                                    key={day}
                                    onClick={() => handleDateClick(day)}
                                    className={`bg-white min-h-[100px] p-2 hover:bg-slate-50 cursor-pointer transition-colors relative flex flex-col items-start gap-1 group ${isToday ? 'bg-blue-50/50' : ''}`}
                                >
                                    <span className={`text-xs ml-auto w-6 h-6 flex items-center justify-center rounded-full ${isToday ? 'bg-blue-600 text-white' : 'text-slate-700'}`}>
                                        {day}
                                    </span>

                                    {dayEvents.map(event => (
                                        <Link key={event.id} href={`/admin/events/${event.id}`} className="w-full">
                                            <div
                                                className={`w-full text-left px-1.5 py-0.5 rounded text-[10px] truncate border ${event.color || 'bg-slate-100'}`}
                                                title={`${event.time} ${event.title} (${event.lecturer})`}
                                            >
                                                {event.time} {event.title}
                                            </div>
                                        </Link>
                                    ))}

                                    {/* Add button on hover */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                                        <Plus className="h-6 w-6 text-slate-400" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>新增課程活動</DialogTitle>
                        <div className="text-sm text-muted-foreground">
                            日期：{selectedDate}
                        </div>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="lecturer">開課講師</Label>
                            <select
                                id="lecturer"
                                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={newEvent.lecturer}
                                onChange={(e) => setNewEvent({ ...newEvent, lecturer: e.target.value })}
                            >
                                <option value="Kathy">Kathy (紅)</option>
                                <option value="Tw516">Tw516 (紫)</option>
                                <option value="Admin">Admin (灰)</option>
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="title">課程名稱</Label>
                            <Input
                                id="title"
                                value={newEvent.title}
                                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                                placeholder="例如：2026 火馬年開運大禮包"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="time">時間</Label>
                            <Input
                                id="time"
                                type="time"
                                value={newEvent.time}
                                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="desc">備註/描述</Label>
                            <Textarea
                                id="desc"
                                value={newEvent.description}
                                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                                placeholder="課程連結或其他資訊..."
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>取消</Button>
                        <Button onClick={handleAddEvent}>確認排程</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
