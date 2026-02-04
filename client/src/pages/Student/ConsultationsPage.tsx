import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogHeader,
    DialogFooter
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
    Calendar as CalendarIcon,
    Clock,
    ChevronRight,
    MessageSquare,
    Video,
    MapPin,
    Loader2,
    CheckCircle
} from "lucide-react";

interface ConsultationService {
    id: number;
    lecturerId: number;
    lecturer: string;
    lecturerAvatar: string;
    type: string;
    duration: number;
    price: number;
    description: string;
    format: string;
}

interface TimeSlot {
    id: number;
    datetime: string;
    duration: number;
    type: string;
    price: string;
    format: string;
}

interface MyBooking {
    id: number;
    lecturer: string;
    type: string;
    datetime: string;
    status: string;
    format: string;
}

// Mock data for demo
const MOCK_CONSULTATIONS: ConsultationService[] = [
    {
        id: 1,
        lecturerId: 2, // Matches Ela in seed data
        lecturer: "劉映彤 Ela",
        lecturerAvatar: "劉",
        type: "事業策略諮詢",
        duration: 60,
        price: 3000,
        description: "針對事業發展策略、目標設定與行動計畫進行一對一諮詢。",
        format: "線上視訊 / 實體"
    },
    {
        id: 2,
        lecturerId: 3, // Matches Kathy in seed data
        lecturer: "Kathy 老師",
        lecturerAvatar: "K",
        type: "NLP 一對一諮詢",
        duration: 60,
        price: 3000,
        description: "針對個人目標進行深度 NLP 技巧指導，協助突破內在限制。",
        format: "線上視訊"
    }
];

export default function ConsultationsPage() {
    const [consultations, setConsultations] = useState<ConsultationService[]>(MOCK_CONSULTATIONS);
    const [myBookings, setMyBookings] = useState<MyBooking[]>([]);
    const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
    const [selectedConsultation, setSelectedConsultation] = useState<ConsultationService | null>(null);
    const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [slotsLoading, setSlotsLoading] = useState(false);

    // Fetch my bookings
    useEffect(() => {
        fetchBookings();
    }, [bookingSuccess]);

    async function fetchBookings() {
        try {
            const res = await fetch('/api/consultations/my', { credentials: 'include' });
            if (res.ok) {
                const data = await res.json();
                setMyBookings(data);
            }
        } catch (err) {
            console.error('Error fetching bookings:', err);
        }
    }

    // Fetch available slots for a lecturer
    async function fetchAvailableSlots(lecturerId: number) {
        setSlotsLoading(true);
        try {
            const res = await fetch(`/api/slots/lecturer/${lecturerId}`);
            if (res.ok) {
                const data = await res.json();
                setAvailableSlots(data);
            } else {
                setAvailableSlots([]);
            }
        } catch (err) {
            console.error('Error fetching slots:', err);
            setAvailableSlots([]);
        } finally {
            setSlotsLoading(false);
        }
    }

    // Open booking dialog
    function handleBookClick(consultation: ConsultationService) {
        setSelectedConsultation(consultation);
        setSelectedSlotId(null);
        setSelectedDate(undefined);
        setBookingSuccess(false);
        setAvailableSlots([]);
        setBookingDialogOpen(true);
        fetchAvailableSlots(consultation.lecturerId);
    }

    // Submit booking
    async function handleBookSubmit() {
        if (!selectedConsultation || !selectedSlotId) return;

        const slot = availableSlots.find(s => s.id === selectedSlotId);
        if (!slot) return;

        setBookingLoading(true);
        try {
            const res = await fetch('/api/consultations/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    lecturerId: selectedConsultation.lecturerId,
                    type: slot.type || selectedConsultation.type,
                    datetime: slot.datetime,
                    duration: slot.duration,
                    format: slot.format,
                    price: parseInt(slot.price),
                    slotId: slot.id
                })
            });

            if (res.ok) {
                setBookingSuccess(true);
            } else {
                alert('預約失敗，請稍後再試');
            }
        } catch (err) {
            console.error('Booking error:', err);
            alert('預約失敗，請稍後再試');
        } finally {
            setBookingLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">諮詢預約</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        預約講師諮詢
                    </h1>
                    <p className="text-slate-600">選擇適合您的諮詢服務，與專業講師進行一對一深度對談</p>
                </div>

                {/* My Bookings Section */}
                <section className="mb-12">
                    <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <CalendarIcon className="h-5 w-5 text-violet-500" />
                        我的預約
                    </h2>
                    {myBookings.length > 0 ? (
                        <div className="grid md:grid-cols-2 gap-4">
                            {myBookings.map((booking) => (
                                <Card key={booking.id} className={`border-l-4 ${booking.status === 'pending' || booking.status === 'confirmed' ? 'border-l-emerald-500' : 'border-l-slate-300'}`}>
                                    <CardContent className="p-4 flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-slate-800">{booking.type}</p>
                                            <p className="text-sm text-slate-500">{booking.lecturer}</p>
                                            <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                                                <Clock className="h-3 w-3" />
                                                <span>{new Date(booking.datetime).toLocaleString('zh-TW')}</span>
                                                <span>•</span>
                                                <span>{booking.format === 'online' ? '線上視訊' : booking.format === 'in-person' ? '實體' : '線上/實體'}</span>
                                            </div>
                                        </div>
                                        <Badge className={booking.status === 'pending' || booking.status === 'confirmed'
                                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}>
                                            {booking.status === 'pending' ? '待確認' : booking.status === 'confirmed' ? '已確認' : '已完成'}
                                        </Badge>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Card className="border-dashed">
                            <CardContent className="p-8 text-center text-slate-400">
                                尚無預約紀錄
                            </CardContent>
                        </Card>
                    )}
                </section>

                {/* Available Consultations */}
                <section>
                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-fuchsia-500" />
                        可預約的諮詢服務
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {consultations.map((consultation) => (
                            <Card key={consultation.id} className="group hover:shadow-xl hover:shadow-violet-100 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                                <CardHeader className="bg-gradient-to-br from-violet-50 to-fuchsia-50 pb-4">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="h-12 w-12 rounded-full bg-white text-violet-600 flex items-center justify-center font-bold text-lg shadow-sm">
                                            {consultation.lecturerAvatar}
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{consultation.lecturer}</CardTitle>
                                            <CardDescription>{consultation.type}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-4">
                                    <p className="text-sm text-slate-600">{consultation.description}</p>

                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <span className="flex items-center gap-1">
                                            <Clock className="h-4 w-4" />
                                            {consultation.duration} 分鐘
                                        </span>
                                        <span className="flex items-center gap-1">
                                            {consultation.format.includes('視訊') ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                                            {consultation.format}
                                        </span>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <span className="font-bold text-violet-700">NT$ {consultation.price.toLocaleString()} 起</span>
                                        <Button
                                            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-md"
                                            onClick={() => handleBookClick(consultation)}
                                        >
                                            預約諮詢
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>

            {/* Booking Dialog */}
            <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
                <DialogContent className="sm:max-w-4xl p-0 overflow-hidden min-h-[550px] flex flex-col md:flex-row gap-0">
                    {bookingSuccess ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-white space-y-6 animate-in fade-in zoom-in-95 duration-300">
                            <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center">
                                <CheckCircle className="h-10 w-10 text-emerald-600" />
                            </div>
                            <div className="space-y-2">
                                <DialogTitle className="text-2xl font-bold text-slate-800">預約成功！</DialogTitle>
                                <DialogDescription className="text-slate-500 text-base max-w-sm mx-auto">
                                    我們已發送確認信至您的信箱。會議連結將於開始前 10 分鐘生效。
                                </DialogDescription>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-lg w-full max-w-xs border border-slate-100">
                                <div className="text-sm text-slate-500 mb-1">會議連結</div>
                                <div className="text-violet-600 font-mono text-sm break-all font-medium select-all">
                                    https://meet.google.com/abc-defg-hij
                                </div>
                            </div>
                            <Button
                                onClick={() => setBookingDialogOpen(false)}
                                className="min-w-[120px]"
                            >
                                好的
                            </Button>
                        </div>
                    ) : (
                        <>
                            {/* Left Panel: Lecturer Info & Calendar */}
                            <div className="w-full md:w-[340px] bg-slate-50/50 p-6 border-r border-slate-100 flex flex-col gap-6 overflow-y-auto">
                                {selectedConsultation && (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold shadow-sm">
                                                {selectedConsultation.lecturerAvatar}
                                            </div>
                                            <div>
                                                <div className="font-medium text-slate-900">{selectedConsultation.lecturer}</div>
                                                <div className="text-xs text-slate-500">{selectedConsultation.type} - {selectedConsultation.duration} 分鐘</div>
                                            </div>
                                        </div>
                                        <Separator className="bg-slate-200" />
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <div className="text-sm font-medium text-slate-700">選取預約日期</div>
                                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-3 flex justify-center">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={setSelectedDate}
                                            className="rounded-md"
                                            modifiers={{
                                                available: (date) => availableSlots.some(slot =>
                                                    new Date(slot.datetime).toDateString() === date.toDateString()
                                                )
                                            }}
                                            modifiersStyles={{
                                                available: { fontWeight: 'bold', color: 'var(--violet-600)', textDecoration: 'underline' }
                                            }}
                                            disabled={(date) => {
                                                const today = new Date();
                                                today.setHours(0, 0, 0, 0);
                                                return date < today;
                                            }}
                                        />
                                    </div>
                                    <div className="text-xs text-slate-400 text-center">
                                        * 標示日期的時段即可預約
                                    </div>
                                </div>
                            </div>

                            {/* Right Panel: Time Slots */}
                            <div className="flex-1 p-6 flex flex-col overflow-hidden bg-white">
                                <div className="mb-6">
                                    <DialogTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                        <CalendarIcon className="h-5 w-5 text-violet-500" />
                                        {selectedDate ? selectedDate.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' }) : '請選擇日期'}
                                    </DialogTitle>
                                    <div className="text-slate-500 text-sm mt-1">選取時段 (台北標準時間)</div>
                                </div>

                                <div className="flex-1 overflow-y-auto pr-2">
                                    {slotsLoading ? (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2">
                                            <Loader2 className="h-8 w-8 animate-spin text-violet-300" />
                                            <div className="text-sm">載入時段中...</div>
                                        </div>
                                    ) : !selectedDate ? (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-2">
                                            <CalendarIcon className="h-12 w-12 opacity-20" />
                                            <div>請先於左側選擇日期</div>
                                        </div>
                                    ) : availableSlots.filter(s => new Date(s.datetime).toDateString() === selectedDate.toDateString()).length === 0 ? (
                                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                            尚無可用時段
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-3 content-start">
                                            {availableSlots
                                                .filter(s => new Date(s.datetime).toDateString() === selectedDate.toDateString())
                                                .sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime())
                                                .map(slot => (
                                                    <Button
                                                        key={slot.id}
                                                        variant={selectedSlotId === slot.id ? "default" : "outline"}
                                                        className={`
                                                        h-auto py-3 px-2 flex flex-col gap-1 border-violet-200 justify-center
                                                        ${selectedSlotId === slot.id
                                                                ? 'bg-violet-600 hover:bg-violet-700 ring-2 ring-violet-200 ring-offset-1'
                                                                : 'hover:border-violet-400 hover:bg-violet-50 text-slate-700 bg-white'}
                                                    `}
                                                        onClick={() => setSelectedSlotId(slot.id)}
                                                    >
                                                        <span className="text-lg font-bold font-mono">
                                                            {new Date(slot.datetime).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false })}
                                                        </span>
                                                        <span className="text-[10px] opacity-80 font-normal">
                                                            {slot.duration} 分鐘 | {slot.format === 'online' ? '線上' : '實體'}
                                                        </span>
                                                    </Button>
                                                ))}
                                        </div>
                                    )}
                                </div>

                                <div className="pt-6 border-t border-slate-100 mt-auto flex justify-end gap-3 bg-white">
                                    <Button variant="ghost" onClick={() => setBookingDialogOpen(false)}>取消</Button>
                                    <Button
                                        className="bg-gradient-to-r from-violet-600 to-fuchsia-600 min-w-[120px]"
                                        disabled={!selectedSlotId || bookingLoading}
                                        onClick={handleBookSubmit}
                                    >
                                        {bookingLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : '確認預約'}
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
