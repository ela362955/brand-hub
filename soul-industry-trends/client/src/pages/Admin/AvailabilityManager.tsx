import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Calendar as CalendarIcon,
    Clock,
    Plus,
    Trash2,
    Video,
    MapPin,
    Loader2,
    CheckCircle,
    Settings2,
    Zap,
    RotateCcw
} from "lucide-react";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Switch } from "@/components/ui/switch";

interface TimeSlot {
    id: number;
    datetime: string;
    duration: number;
    type: string;
    price: string;
    format: string;
    isBooked: boolean;
}

const TIME_GRID_START = 9; // 9:00
const TIME_GRID_END = 22; // 22:00

export default function AvailabilityManager() {
    const [slots, setSlots] = useState<TimeSlot[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [processingTime, setProcessingTime] = useState<string | null>(null); // Track which slot is being toggled

    // Default settings for quick add
    const [defaultDuration, setDefaultDuration] = useState("60");
    const [defaultType, setDefaultType] = useState("一對一諮詢");
    const [defaultPrice, setDefaultPrice] = useState("3000");
    const [defaultFormat, setDefaultFormat] = useState("online");

    // Fetch existing slots
    useEffect(() => {
        fetchSlots();
    }, []);

    async function fetchSlots() {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch('/api/slots/my', {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setSlots(data);
            }
        } catch (err) {
            console.error('Error fetching slots:', err);
        } finally {
            setLoading(false);
        }
    }

    // Generate time grid based on duration
    const timeGrid = [];
    const interval = parseInt(defaultDuration) || 30;

    let currentMinutes = TIME_GRID_START * 60;
    const endMinutes = TIME_GRID_END * 60;

    while (currentMinutes < endMinutes) {
        const hour = Math.floor(currentMinutes / 60);
        const minute = currentMinutes % 60;
        timeGrid.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
        currentMinutes += interval;
    }

    // Helper to get HH:mm string from Date object safely
    const getTimeString = (dateObj: Date) => {
        const h = dateObj.getHours().toString().padStart(2, '0');
        const m = dateObj.getMinutes().toString().padStart(2, '0');
        return `${h}:${m}`;
    };

    // Toggle slot availability
    async function handleToggleSlot(time: string) {
        if (!selectedDate || processingTime) return;

        setProcessingTime(time);

        try {
            const token = localStorage.getItem("token");
            const dateStr = selectedDate.getFullYear() + '-' +
                String(selectedDate.getMonth() + 1).padStart(2, '0') + '-' +
                String(selectedDate.getDate()).padStart(2, '0');
            const datetimeCheck = `${dateStr}T${time}:00`;

            // Find if slot exists
            const existingSlot = slots.find(s => {
                const slotDate = new Date(s.datetime);
                // Check date match (local)
                const isDateMatch = slotDate.getFullYear() === selectedDate.getFullYear() &&
                    slotDate.getMonth() === selectedDate.getMonth() &&
                    slotDate.getDate() === selectedDate.getDate();
                // Check time match
                return isDateMatch && getTimeString(slotDate) === time;
            });

            if (existingSlot) {
                // DELETE
                if (existingSlot.isBooked) {
                    alert('此時段已被預約，無法取消');
                    return;
                }
                const res = await fetch(`/api/slots/${existingSlot.id}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    setSlots(prev => prev.filter(s => s.id !== existingSlot.id));
                }
            } else {
                // CREATE
                const res = await fetch('/api/slots', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        datetime: datetimeCheck,
                        duration: parseInt(defaultDuration),
                        type: defaultType,
                        price: parseInt(defaultPrice),
                        format: defaultFormat
                    })
                });

                if (res.ok) {
                    await fetchSlots(); // Refresh to get ID
                }
            }
        } catch (err) {
            console.error('Error toggling slot:', err);
        } finally {
            setProcessingTime(null);
        }
    }

    // Filter slots for selected date
    const currentDaySlots = selectedDate ? slots.filter(slot => {
        const slotDate = new Date(slot.datetime);
        return slotDate.getFullYear() === selectedDate.getFullYear() &&
            slotDate.getMonth() === selectedDate.getMonth() &&
            slotDate.getDate() === selectedDate.getDate();
    }) : [];

    const isSlotActive = (time: string) => {
        return currentDaySlots.some(s => {
            const slotDate = new Date(s.datetime);
            return getTimeString(slotDate) === time;
        });
    };

    const getSlotInfo = (time: string) => {
        return currentDaySlots.find(s => {
            const slotDate = new Date(s.datetime);
            return getTimeString(slotDate) === time;
        });
    }

    // Bulk actions
    async function clearAllDay() {
        if (!confirm('確定要刪除當日所有未預約時段嗎？')) return;
        const slotsToDelete = currentDaySlots.filter(s => !s.isBooked);

        for (const slot of slotsToDelete) {
            try {
                const token = localStorage.getItem("token");
                await fetch(`/api/slots/${slot.id}`, {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                });
            } catch (e) {
                console.error(e);
            }
        }
        await fetchSlots();
    }

    return (
        <div className="h-[calc(100vh-120px)] flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Clock className="h-6 w-6 text-pink-500" />
                        時段管理 (Availability)
                    </h2>
                    <p className="text-slate-500 text-sm">點擊按鈕切換時段狀態：<span className="font-bold text-pink-500">粉色 (有空)</span> / <span className="font-bold text-slate-400">灰色 (沒空)</span></p>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-6 overflow-hidden">
                {/* Left: Calendar */}
                <div className="w-full md:w-[350px] bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col h-fit">
                    <CalendarComponent
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border-0 w-full"
                        classNames={{
                            month: "space-y-4 w-full",
                            table: "w-full border-collapse space-y-1",
                            head_row: "flex w-full",
                            row: "flex w-full mt-2",
                            cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-pink-100 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                            day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-slate-100 rounded-md transition-colors",
                            day_selected: "bg-pink-500 text-white hover:bg-pink-500 hover:text-white focus:bg-pink-500 focus:text-white",
                            day_today: "bg-slate-100 text-slate-900 font-bold",
                        }}
                        modifiers={{
                            hasSlots: (date) => slots.some(s => new Date(s.datetime).toDateString() === date.toDateString())
                        }}
                        modifiersStyles={{
                            hasSlots: { fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: '#ec4899' }
                        }}
                    />

                    <div className="mt-6 space-y-4">
                        <div className="text-sm font-medium text-slate-900 flex items-center gap-2">
                            <Settings2 className="h-4 w-4" />
                            預設設定 (套用於新時段)
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <Label className="text-xs text-slate-500">時長 (分)</Label>
                                <Select value={defaultDuration} onValueChange={setDefaultDuration}>
                                    <SelectTrigger className="h-8 text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="30">30</SelectItem>
                                        <SelectItem value="60">60</SelectItem>
                                        <SelectItem value="90">90</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label className="text-xs text-slate-500">價格</Label>
                                <Input
                                    className="h-8 text-xs"
                                    value={defaultPrice}
                                    onChange={e => setDefaultPrice(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1 col-span-2">
                                <Label className="text-xs text-slate-500">形式</Label>
                                <Select value={defaultFormat} onValueChange={setDefaultFormat}>
                                    <SelectTrigger className="h-8 text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="online">線上視訊</SelectItem>
                                        <SelectItem value="in-person">實體面談</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Grid */}
                <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <CalendarIcon className="h-5 w-5 text-pink-500" />
                            <h3 className="font-bold text-lg text-slate-800">
                                {selectedDate ? selectedDate.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' }) : '請選擇日期'}
                            </h3>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={clearAllDay} disabled={currentDaySlots.length === 0} className="text-xs h-8">
                                <RotateCcw className="h-3 w-3 mr-1" /> 清除當日
                            </Button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
                        {!selectedDate ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                <CalendarIcon className="h-12 w-12 opacity-20 mb-2" />
                                請先選擇日期
                            </div>
                        ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                                {timeGrid.map(time => {
                                    const active = isSlotActive(time);
                                    const slotInfo = getSlotInfo(time);
                                    const isBooked = slotInfo?.isBooked;
                                    const processing = processingTime === time;

                                    return (
                                        <Button
                                            key={time}
                                            variant={active ? "default" : "outline"}
                                            className={`
                                                h-16 flex flex-col items-center justify-center border-2 transition-all relative
                                                ${active
                                                    ? (isBooked ? 'bg-blue-100 border-blue-200 text-blue-800 hover:bg-blue-200' : 'bg-pink-500 border-pink-500 text-white hover:bg-pink-600 hover:border-pink-600')
                                                    : 'bg-white border-slate-200 text-slate-400 hover:border-pink-300 hover:text-pink-500 hover:bg-pink-50'
                                                }
                                            `}
                                            onClick={() => handleToggleSlot(time)}
                                            disabled={processing || isBooked}
                                        >
                                            {processing ? (
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                            ) : isBooked ? (
                                                <>
                                                    <span className="text-base font-bold">{time}</span>
                                                    <span className="text-[10px] flex items-center gap-1"><CheckCircle className="h-3 w-3" /> 已預約</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="text-lg font-bold tracking-wide">{time}</span>
                                                    {active && <span className="text-[10px] opacity-80 font-normal">{slotInfo?.duration}m</span>}
                                                </>
                                            )}
                                        </Button>
                                    );
                                })}
                            </div>
                        )}
                        <div className="mt-8 text-center text-slate-400 text-xs">
                            <p>點擊時段以 切換 開啟/關閉 狀態</p>
                            <p>設定將自動儲存 (預約成功的時段無法關閉)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
