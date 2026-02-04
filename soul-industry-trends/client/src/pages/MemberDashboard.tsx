import React, { useEffect, useState } from 'react';
import { useLocation, useRoute, Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Settings,
    TrendingUp,
    Calendar,
    FileText,
    Award,
    Link as LinkIcon,
    ShoppingBag,
    Activity,
    Clock,
    CheckCircle2,
    Video,
    ChevronLeft,
    ChevronRight,
    PlayCircle,
    User,
    MapPin,
    AlertCircle,
    Sparkles,
    Shield,
    Gem,
    Compass,
    Plus,
    MoreVertical,
    Mail,
    Smartphone,
    Globe,
    LogOut,
    X,
    Receipt
} from 'lucide-react';
import BookingModal from '@/components/BookingModal';
import BookingDetailModal from '@/components/BookingDetailModal';
import { useBookings } from '@/contexts/BookingContext';
import { useOrders, Order, OrderItem } from '@/contexts/OrderContext';
import { useCart } from '@/contexts/CartContext';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- Mock Data Imports ---
import { REGISTRATION_COURSES } from '@/lib/courseData';

const OrderDetailModal = ({
    isOpen,
    onClose,
    order,
    onBook
}: {
    isOpen: boolean;
    onClose: () => void;
    order: Order | null;
    onBook: () => void;
}) => {
    if (!order) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] p-0 overflow-hidden border-none bg-stone-50">
                <ScrollArea className="h-full max-h-[90vh]">
                    <div className="p-8">
                        <DialogHeader className="mb-6 flex flex-row items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                    <Receipt className="w-5 h-5" />
                                </div>
                                <div>
                                    <DialogTitle className="text-xl font-serif font-bold text-slate-900">
                                        訂單詳情
                                    </DialogTitle>
                                    <p className="text-xs text-slate-500 font-mono mt-1">{order.id}</p>
                                </div>
                            </div>
                        </DialogHeader>

                        <div className="space-y-6">
                            {/* Order Status */}
                            <div className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center">
                                <div>
                                    <div className="text-xs text-slate-500 font-bold uppercase mb-1">Status</div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-green-500" />
                                        <span className="font-bold text-slate-800 capitalize">{order.status}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-slate-500 font-bold uppercase mb-1">Date</div>
                                    <div className="font-mono text-slate-800">{new Date(order.createdAt).toLocaleDateString()}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-slate-500 font-bold uppercase mb-1">Total</div>
                                    <div className="font-bold text-amber-600 text-lg">${order.totalPrice.toLocaleString()}</div>
                                </div>
                            </div>

                            {/* Items List */}
                            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                                <div className="p-4 bg-slate-50 border-b border-slate-100 font-bold text-slate-700 text-sm">
                                    購買項目
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                                            <div>
                                                <h4 className="font-bold text-slate-800">{item.name}</h4>
                                                {item.description && (
                                                    <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                                                )}
                                                <div className="mt-2 flex gap-2">
                                                    <span className="text-xs px-2 py-1 bg-slate-100 rounded text-slate-600">
                                                        {item.type === 'consultation' ? '諮詢服務' : '商品'}
                                                    </span>
                                                    {item.lecturerName && (
                                                        <span className="text-xs px-2 py-1 bg-amber-50 text-amber-700 rounded border border-amber-100">
                                                            講師: {item.lecturerName}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2 min-w-[100px]">
                                                <div className="font-bold text-slate-900">${item.price.toLocaleString()}</div>
                                                {item.type === 'consultation' && (
                                                    <Button
                                                        size="sm"
                                                        className="bg-amber-500 hover:bg-amber-600 text-white w-full"
                                                        onClick={onBook}
                                                    >
                                                        前往預約
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer Info */}
                            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex gap-3 text-sm text-amber-800">
                                <AlertCircle className="w-5 h-5 shrink-0" />
                                <p>
                                    如對訂單有任何疑問，請聯繫客服或參考常見問題。諮詢服務請務必在有效期內完成預約。
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
};

const MemberDashboard = () => {
    const [, setLocation] = useLocation();
    const { addToCart } = useCart();
    const [match, params] = useRoute("/student/:page");
    const [activeTab, setActiveTab] = useState('overview');

    // Sync URL with Tab
    useEffect(() => {
        if (match && params?.page) {
            setActiveTab(params.page);
        }
    }, [match, params]);

    // --- Student Data ---
    const [studentDetails] = useState({
        basic: {
            name: '劉映彤',
            email: 'ela362955@gmail.com',
            role: 'Diamond VIP',
            originalSpirit: '', // Empty means not connected
            archetype: '赤鷹 (Red Eagle)',
            birthDate: '1997-04-05',
            birthTime: '',
            birthCity: ''
        },
        energyProfile: {
            primary: { number: 1, name: '自信與開創', type: 'ROSE GOLD', desc: '自信、行動、獨立、開創人生新篇章' },
            secondary: { number: 6, name: '愛與責任', type: 'SILVER', desc: '修復家庭、人際、照顧過度或匱乏' }
        },
        interests: ['占星學', '人類圖', '塔羅占卜', '希塔療癒', '阿卡西紀錄', '水晶能量', '瑜珈知覺', '靈氣', '薩滿'],
        manifestation: '我希望能夠更深入了解自己的潛意識，透過療癒內在小孩，找回生命原本的創造力與熱情。'
    });

    // --- Mock Data: My Courses ---
    const [memberCourses] = useState({
        participated: [
            { id: 1, title: '靈魂藍圖解讀工作坊:探索你的生命目的', type: '工作坊', date: '2026/02/10', status: '已完成', image: 'bg-blue-100 text-blue-800', progress: 100 },
            { id: 2, title: '每日靜心引導 30 天', type: '線上課程', progress: 85, status: '進行中', image: 'bg-stone-100', date: '2026/02/01' }
        ],
        pending: [
            { id: 3, title: '高維顯化法則：大師班', type: '線上課程', purchaseDate: '2026/01/20', status: '尚未開始' }
        ]
    });

    // --- Member State ---
    const [memberCourseTab, setMemberCourseTab] = useState<'history' | 'workshop' | 'replay' | 'unstarted' | 'vouchers' | 'appointments'>('history');
    const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');

    // --- Mock Data ---
    const [registrationCourses] = useState(REGISTRATION_COURSES);
    const [achievements] = useState({
        level: 'Diamond VIP',
        points: 1250,
        nextLevel: 2000,
        badges: ['早鳥先鋒', '靈魂探索者', '全勤學員']
    });
    const [stats] = useState({
        coursesCount: 3,
        courseProgress: 80,
        points: 450,
        level: 'Level 2',
        nextConsultation: { date: '1/28', time: '14:00' }
    });

    // --- Appointments State ---
    const [myAppointments, setMyAppointments] = useState([
        { id: 'apt-1', date: 'FEB 14', time: '下午02:00', title: '1-on-1 深度靈魂諮詢', mentor: '王老師', color: 'bg-amber-50 border-amber-200', status: 'Confirmed' },
        { id: 'apt-2', date: 'FEB 15', time: '上午10:30', title: '靈魂藍圖解讀', mentor: '李老師', color: 'bg-white border-slate-100', status: 'Confirmed' },
        { id: 'apt-3', date: 'FEB 18', time: '上午09:00', title: '企業能量風水規劃', mentor: '李老師', color: 'bg-white border-slate-100', status: 'Confirmed' },
    ]);

    // --- Mock Vouchers Data ---
    const [myVouchers] = useState([
        { id: 'v-1', title: '1對1 靈魂定位深度諮詢 - 映彤老師', code: 'CONSULT-YINGTONG', type: 'Consultation', status: 'Available', expiry: '2026/12/31' },
        { id: 'v-2', title: '靈魂藍圖解讀 - 基礎版', code: 'READ-BASIC', type: 'Reading', status: 'Available', expiry: '2026/06/30' }
    ]);

    // --- Booking Context ---
    const { bookings } = useBookings();

    // --- Orders Context ---
    const { orders } = useOrders();

    // --- Modals ---
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [selectedVoucherForBooking, setSelectedVoucherForBooking] = useState<any>(null);
    const [bookingDetailModalOpen, setBookingDetailModalOpen] = useState(false);
    const [selectedBookingForDetail, setSelectedBookingForDetail] = useState<any>(null);
    const [orderDetailModalOpen, setOrderDetailModalOpen] = useState(false);
    const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<any>(null);


    // --- Calendar State ---
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // Feb 2026

    // --- Persistence for Appointments ---
    useEffect(() => {
        const savedAppointments = localStorage.getItem('soul_member_appointments');
        if (savedAppointments) {
            setMyAppointments(JSON.parse(savedAppointments));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('soul_member_appointments', JSON.stringify(myAppointments));
    }, [myAppointments]);

    // --- Logout Logic ---
    const handleLogout = () => {
        localStorage.removeItem('soul_user_role');
        localStorage.removeItem('soul_user_name');
        localStorage.removeItem('soul_user_profile');
        localStorage.removeItem('token');
        setLocation('/login');
    };

    // --- Booking Handlers ---
    const handleOpenBooking = (voucher: any) => {
        setSelectedVoucherForBooking(voucher);
        setBookingModalOpen(true);
    };

    const handleOpenOrderDetail = (order: any) => {
        setSelectedOrderForDetail(order);
        setOrderDetailModalOpen(true);
    };

    const handleGoToBookingFromOrder = () => {
        setOrderDetailModalOpen(false);
        setMemberCourseTab('vouchers');
        setLocation('/student/courses');
        // Scroll to top or simplified handling
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };


    const handleBookingSuccess = (booking: any) => {
        // Format date/time for display
        const dateObj = new Date(booking.selectedDate);
        const month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
        const day = dateObj.getDate();

        // Add to appointments
        const newAppointment = {
            id: booking.id || `apt-${Date.now()}`,
            date: `${month} ${day}`,
            time: booking.selectedTime,
            title: booking.voucherTitle,
            mentor: booking.lecturerName || '老師',
            color: 'bg-green-50 border-green-200',
            status: 'Confirmed'
        };

        setMyAppointments([newAppointment, ...myAppointments]);
        setBookingModalOpen(false);
        setActiveTab('appointments'); // Switch to appointments tab
        setMemberCourseTab('appointments'); // Also switch sub-tab if in courses view
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': // Dashboard Home
                return (
                    <div className="space-y-8">
                        {/* Top Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <GlassCard className="p-6 flex flex-col justify-between h-32 relative overflow-hidden">
                                <div className="text-sm text-slate-500 font-bold">已修課程</div>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-serif font-bold text-slate-800">{stats.coursesCount}</span>
                                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full mb-1">進度 {stats.courseProgress}%</span>
                                </div>
                            </GlassCard>
                            <GlassCard className="p-6 flex flex-col justify-between h-32 relative overflow-hidden">
                                <div className="text-sm text-slate-500 font-bold">靈魂積分</div>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-serif font-bold text-slate-800">{stats.points}</span>
                                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full mb-1">{stats.level}</span>
                                </div>
                            </GlassCard>
                            <GlassCard className="p-6 flex flex-col justify-between h-32 relative overflow-hidden">
                                <div className="text-sm text-slate-500 font-bold">下一次諮詢</div>
                                <div className="flex items-end gap-2">
                                    <span className="text-4xl font-serif font-bold text-slate-800">{stats.nextConsultation.date}</span>
                                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full mb-1">{stats.nextConsultation.time}</span>
                                </div>
                            </GlassCard>
                        </div>

                        {/* Learning Progress Section */}
                        <div>
                            <h3 className="text-lg font-serif font-bold text-slate-700 mb-4 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-amber-500" /> 學習進度
                            </h3>
                            <GlassCard className="p-8">
                                <div className="flex justify-between items-end mb-2">
                                    <h4 className="text-xl font-bold text-slate-800">靈魂藍圖解讀：基礎篇</h4>
                                    <span className="text-2xl font-bold text-amber-500">80%</span>
                                </div>
                                <div className="w-full bg-orange-100 h-3 rounded-full overflow-hidden mb-3">
                                    <div className="bg-orange-500 h-full rounded-full" style={{ width: '80%' }} />
                                </div>
                                <p className="text-sm text-slate-500">上次學習：第 3 章 - 能量中心</p>

                                <div className="mt-8 pt-6 border-t border-slate-100">
                                    <div className="flex gap-4 items-start">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-amber-400 shrink-0" />
                                        <div>
                                            <h5 className="font-bold text-slate-800">完成測驗</h5>
                                            <p className="text-slate-600 text-sm mt-1">您完成了「靈魂原型測試」，結果為：開創者</p>
                                        </div>
                                        <span className="ml-auto text-xs text-slate-400">3 天前</span>
                                    </div>
                                </div>
                                <div className="mt-6 text-right">
                                    <Button onClick={() => setLocation('/course/1')} className="bg-amber-500 hover:bg-amber-600">繼續學習</Button>
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                );

            // ... (Other cases will be updated in next steps) ...

            case 'courses':
                return (
                    <div className="space-y-8">
                        {/* Header & Controls */}
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800">
                                我的學習旅程
                            </h2>
                            <div className="flex bg-white rounded-lg p-1 border border-slate-200">
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${viewMode === 'list' ? 'bg-amber-100 text-amber-800' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <LayoutDashboard className="w-4 h-4" /> 列表模式
                                </button>
                                <button
                                    onClick={() => setViewMode('calendar')}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all ${viewMode === 'calendar' ? 'bg-amber-100 text-amber-800' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <Calendar className="w-4 h-4" /> 日曆模式
                                </button>
                            </div>
                        </div>

                        {/* Sub-Navigation Tabs */}
                        <div className="flex gap-8 border-b border-slate-200 overflow-x-auto">
                            {[
                                { id: 'history', label: '歷史課程 (2)' },
                                { id: 'workshop', label: '工作坊' },
                                { id: 'replay', label: '線上課程回放' },
                                { id: 'unstarted', label: '未啟動課程 (1)' },
                                { id: 'vouchers', label: '靈魂兌換券 (2)' },
                                { id: 'appointments', label: '我的預約 (3)' },
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setMemberCourseTab(tab.id as any)}
                                    className={`pb-4 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${memberCourseTab === tab.id ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Content Area */}
                        {viewMode === 'calendar' ? (
                            <GlassCard className="p-8">
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-3xl font-serif font-bold text-slate-800">February 2026</h3>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="icon"><ChevronLeft className="w-4 h-4" /></Button>
                                        <Button variant="outline" size="icon"><ChevronRight className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-7 border-t border-l border-slate-200">
                                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                                        <div key={d} className="p-4 text-center text-xs font-bold text-slate-400 border-r border-b border-slate-200 bg-slate-50 uppercase tracking-widest">{d}</div>
                                    ))}
                                    {/* Calendar Days Mock */}
                                    {Array.from({ length: 35 }).map((_, i) => {
                                        const day = i - 0; // Starts Sunday Feb 1st (Mock)
                                        const isCurrentMonth = day > 0 && day <= 28;
                                        // Mock Events
                                        const events = [
                                            { day: 1, title: '每日靜心引導...', color: 'bg-indigo-100 text-indigo-700' },
                                            { day: 10, title: '靈魂藍圖解讀...', color: 'bg-purple-100 text-purple-700' },
                                            { day: 14, title: '1-on-1 深度...', color: 'bg-amber-100 text-amber-700' },
                                            { day: 18, title: '企業能量風...', color: 'bg-orange-100 text-orange-700' },
                                        ].filter(e => e.day === day);

                                        return (
                                            <div key={i} className={`min-h-[120px] p-2 border-r border-b border-slate-200 relative ${isCurrentMonth ? 'bg-white' : 'bg-slate-50'}`}>
                                                {isCurrentMonth && (
                                                    <>
                                                        <span className={`text-sm font-bold ${day === 14 ? 'w-6 h-6 rounded-full bg-amber-400 text-white flex items-center justify-center' : 'text-slate-700'}`}>{day}</span>
                                                        <div className="mt-2 space-y-1">
                                                            {events.map((ev, idx) => (
                                                                <div key={idx} className={`text-[10px] px-2 py-1 rounded font-bold truncate ${ev.color}`}>
                                                                    {ev.title}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </GlassCard>
                        ) : (
                            <div className="space-y-4">
                                {(memberCourseTab === 'history' || memberCourseTab === 'workshop' || memberCourseTab === 'replay' || memberCourseTab === 'unstarted') && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Filter logic mock - for now showing all participated for history/workshop/replay to ensure content visibility */}
                                        {(memberCourseTab === 'unstarted' ? memberCourses.pending : memberCourses.participated).map((course: any) => (
                                            <GlassCard key={course.id} className="p-0 overflow-hidden group hover:shadow-lg transition-all border-amber-100">
                                                <div className="h-40 bg-slate-200 relative">
                                                    <div className={`absolute inset-0 ${course.image} opacity-80`} />
                                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all" />
                                                    <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-[10px] font-bold shadow-sm uppercase tracking-wider text-slate-600">
                                                        {course.type}
                                                    </div>
                                                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                                                        <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden backdrop-blur-sm">
                                                            <div className="bg-amber-400 h-full rounded-full" style={{ width: `${course.progress || 0}%` }} />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="p-5">
                                                    <h4 className="font-bold text-lg text-slate-800 mb-2 leading-tight h-14 line-clamp-2">{course.title}</h4>
                                                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50">
                                                        <span className={`text-xs flex items-center gap-1 font-bold ${course.status === '已完成' ? 'text-green-600' : 'text-amber-600'}`}>
                                                            {course.status === '已完成' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                                            {course.status || '進行中'}
                                                        </span>
                                                        <Button
                                                            size="sm"
                                                            className="bg-slate-900 text-white hover:bg-amber-600 transition-colors"
                                                            onClick={() => {
                                                                if (course.id.startsWith('reg-')) {
                                                                    setLocation(`/courses/${course.id}/learn`);
                                                                } else {
                                                                    setLocation(`/course/${course.id}`);
                                                                }
                                                            }}
                                                        >
                                                            {memberCourseTab === 'unstarted' ? '開始課程' : '繼續學習'}
                                                        </Button>
                                                    </div>
                                                </div>
                                            </GlassCard>
                                        ))}
                                        {/* Show empty state if filtering results in no items (simple check) */}
                                        {((memberCourseTab === 'unstarted' ? memberCourses.pending : memberCourses.participated).length === 0) && (
                                            <div className="col-span-full p-12 text-center text-slate-400">
                                                目前沒有相關課程
                                            </div>
                                        )}
                                    </div>
                                )}

                                {memberCourseTab === 'appointments' && (
                                    <>
                                        {myAppointments.map((apt, idx) => (
                                            <GlassCard key={idx} className={`p-0 flex border-l-4 ${idx === 0 ? 'border-l-amber-500' : 'border-l-amber-200'}`}>
                                                <div className="p-8 flex flex-col items-center justify-center bg-amber-50/50 min-w-[120px] border-r border-slate-100">
                                                    <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">{apt.date.split(' ')[0]}</span>
                                                    <span className="text-3xl font-serif font-bold text-slate-800">{apt.date.split(' ')[1]}</span>
                                                </div>
                                                <div className="p-6 flex-grow flex justify-between items-center">
                                                    <div>
                                                        <div className="text-sm text-slate-400 mb-1 flex items-center gap-2">
                                                            <Clock className="w-4 h-4" /> {apt.time}
                                                        </div>
                                                        <h3 className="text-xl font-bold text-slate-800 mb-1">{apt.title}</h3>
                                                        <p className="text-amber-600 font-bold text-sm">諮詢師: {apt.mentor}</p>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button className="bg-slate-900 text-white hover:bg-slate-800">進入會議室</Button>
                                                        <Button variant="outline" size="icon"><FileText className="w-4 h-4" /></Button>
                                                    </div>
                                                </div>
                                            </GlassCard>
                                        ))}
                                    </>
                                )}

                                {memberCourseTab === 'vouchers' && (
                                    <div className="grid gap-4">
                                        {myVouchers.length > 0 ? (
                                            myVouchers.map((voucher) => (
                                                <GlassCard key={voucher.id} className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 border-l-4 border-l-amber-500">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                                            <Award className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-slate-800 text-lg">{voucher.title}</h4>
                                                            <div className="flex gap-4 text-xs text-slate-500">
                                                                <span className="font-mono">Code: {voucher.code}</span>
                                                                <span>有效期至: {voucher.expiry}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        className="bg-slate-900 text-white hover:bg-amber-600 shadow-lg px-8 rounded-full"
                                                        onClick={() => handleOpenBooking(voucher)}
                                                    >
                                                        立即預約
                                                    </Button>
                                                </GlassCard>
                                            ))
                                        ) : (
                                            <GlassCard className="p-8 text-center border-dashed border-2 border-slate-200">
                                                <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                                                <p className="text-slate-500">目前沒有可用的兌換券</p>
                                                <Button variant="link" className="text-amber-600">去商店逛逛</Button>
                                            </GlassCard>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );

            case 'registration':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                                    <BookOpen className="w-6 h-6 text-amber-500" />
                                    探索新課程
                                </h2>
                                <p className="text-slate-500 text-sm mt-1">為妳的靈魂挑選下一段成長旅程</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {registrationCourses.map((course) => (
                                <GlassCard key={course.id} className="h-full flex flex-col p-0 overflow-hidden group hover:shadow-xl transition-all duration-300 border-none bg-white">
                                    <div className={`p-6 ${course.imageColor} relative overflow-hidden`}>
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8" />
                                        <div className="relative z-10">
                                            <span className="inline-block px-2 py-1 rounded bg-white/20 backdrop-blur-sm text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-3">
                                                {course.category || '專業課程'}
                                            </span>
                                            <h3 className="font-bold text-lg leading-tight mb-2 text-slate-800 line-clamp-2 h-14">{course.title}</h3>
                                            <div className="text-sm text-slate-600 font-medium">講師: {course.instructor}</div>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow bg-white">
                                        <p className="text-sm text-slate-500 mb-6 line-clamp-3">
                                            這門課程將協助妳深入探索內在，提升特定的靈性技能與生命覺察力。
                                        </p>
                                        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                                            <div className="text-amber-600 font-bold text-xl">${course.price.toLocaleString()}</div>
                                            <Button
                                                className="rounded-full bg-slate-900 hover:bg-amber-600 text-white transition-colors"
                                                onClick={() => addToCart({ id: course.id, name: course.title, price: course.price, description: course.instructor })}
                                            >
                                                立即報名
                                            </Button>
                                        </div>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                );
            // ... keep other simple cases or update later

            case 'schedule': // "我的學習課表" in navigation (mapped to 'schedule')
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-amber-500" />
                            學習行事曆
                        </h2>
                        <GlassCard className="p-8 border-amber-100 bg-white/90">
                            {/* Simple Calendar View */}
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-slate-700">
                                    {currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
                                </h3>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}>
                                        <ChevronLeft className="w-4 h-4" />
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}>
                                        <ChevronRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                    <div key={d} className="bg-slate-50 p-3 text-center text-xs font-bold text-slate-500 uppercase">{d}</div>
                                ))}
                                {Array.from({ length: 35 }).map((_, i) => {
                                    // Simplified calendar logic
                                    const day = i + 1;
                                    // Mock check for booking
                                    const hasBooking = bookings.find((b: any) => new Date(b.selectedDate).getDate() === day);

                                    return (
                                        <div key={i} className={`min-h-[80px] bg-white p-2 relative text-sm ${hasBooking ? 'bg-green-50' : ''}`}>
                                            <span className="font-bold text-slate-700">{day <= 28 ? day : ''}</span>
                                            {day <= 28 && hasBooking && (
                                                <div className="mt-1 p-1 rounded bg-green-100 text-green-800 text-xs truncate">
                                                    預約: {hasBooking.voucherTitle}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </GlassCard>
                    </div>
                );

            case 'results':
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                            <Activity className="w-6 h-6 text-amber-500" />
                            測驗結果與分析
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Mock Result Card */}
                            <Link href="/result">
                                <GlassCard className="p-6 cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-amber-500 group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">2026/01/15 測驗</div>
                                            <h3 className="text-xl font-bold text-slate-800">靈魂原型：赤鷹 (Red Eagle)</h3>
                                        </div>
                                        <div className="p-2 bg-amber-100 rounded-full text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                            <Activity className="w-6 h-6" />
                                        </div>
                                    </div>
                                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                                        您擁有強大的行動力與直覺，是天生的開拓者。在團隊中往往扮演領頭羊的角色...
                                    </p>
                                    <div className="flex gap-2">
                                        <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600 font-bold">行動力 95%</span>
                                        <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600 font-bold">直覺 88%</span>
                                    </div>
                                </GlassCard>
                            </Link>
                        </div>
                    </div>
                );

            case 'achievements':
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                            <LinkIcon className="w-6 h-6 text-amber-500" />
                            推廣與成就
                        </h2>
                        <GlassCard className="p-8 border-amber-100">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full border-4 border-amber-300 flex items-center justify-center bg-amber-50">
                                        <Award className="w-16 h-16 text-amber-500" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white">
                                        {achievements.level}
                                    </div>
                                </div>
                                <div className="flex-grow space-y-4 text-center md:text-left">
                                    <div>
                                        <div className="flex justify-between text-sm font-bold text-slate-600 mb-1">
                                            <span>目前積分: {achievements.points}</span>
                                            <span>下一等級: {achievements.nextLevel}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                            <div className="bg-gradient-to-r from-amber-400 to-amber-600 h-full rounded-full" style={{ width: '60%' }} />
                                        </div>
                                        <p className="text-xs text-slate-400 mt-2">再累積 750 分即可升級為 <span className="text-amber-600 font-bold">Black VIP</span></p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-slate-700 mb-2">已獲得勳章</h4>
                                        <div className="flex gap-2 justify-center md:justify-start">
                                            {achievements.badges.map(badge => (
                                                <span key={badge} className="px-3 py-1 bg-amber-50 border border-amber-100 text-amber-800 text-xs font-bold rounded-full">
                                                    {badge}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>

                        <GlassCard className="p-6 bg-slate-50 border-slate-200">
                            <h3 className="font-bold text-slate-800 mb-4">我的推廣連結</h3>
                            <div className="flex gap-2">
                                <div className="flex-grow bg-white border border-slate-200 rounded p-2 font-mono text-sm text-slate-500 overflow-hidden text-ellipsis whitespace-nowrap">
                                    https://soultrends.io/ref/yingtong
                                </div>
                                <Button className="bg-slate-900 text-white">複製</Button>
                            </div>
                            <p className="text-xs text-slate-400 mt-2">分享此連結給朋友，雙方皆可獲得 100 積分。</p>
                        </GlassCard>
                    </div>
                );

            case 'orders':
                return (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                                <ShoppingBag className="w-6 h-6 text-amber-500" />
                                訂單記錄
                            </h2>
                        </div>

                        <GlassCard className="p-8 bg-white/90">
                            {orders.length === 0 ? (
                                <div className="text-center text-slate-400 py-12">
                                    <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                    <p>目前沒有訂單記錄</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead>
                                            <tr className="border-b border-slate-200 text-slate-500">
                                                <th className="pb-4 font-bold">訂單編號</th>
                                                <th className="pb-4 font-bold">購買項目</th>
                                                <th className="pb-4 font-bold">日期</th>
                                                <th className="pb-4 font-bold">金額</th>
                                                <th className="pb-4 font-bold">狀態</th>
                                                <th className="pb-4 font-bold text-right">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {orders.map((order: any, idx) => (
                                                <tr key={order.id} className="hover:bg-amber-50/50 transition-colors">
                                                    <td className="py-6 font-mono text-slate-500">ORD-202601{20 - idx}-00{order.id}</td>
                                                    <td className="py-6 font-bold text-slate-800 max-w-xs truncate">{order.items[0]?.name} {order.items.length > 1 && `+${order.items.length - 1}`}</td>
                                                    <td className="py-6 text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                                    <td className="py-6 font-bold text-slate-900">${order.totalPrice.toLocaleString()}</td>
                                                    <td className="py-6">
                                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">Completed</span>
                                                    </td>
                                                    <td className="py-6 text-right">
                                                        <button
                                                            className="text-amber-600 hover:text-amber-700 font-bold text-xs hover:underline"
                                                            onClick={() => handleOpenOrderDetail(order)}
                                                        >
                                                            查看詳情
                                                        </button>
                                                    </td>

                                                </tr>
                                            ))}
                                            {/* Mock extra row for demo */}
                                            <tr className="hover:bg-amber-50/50 transition-colors">
                                                <td className="py-6 font-mono text-slate-500">ORD-20251210-108</td>
                                                <td className="py-6 font-bold text-slate-800">2025 靈魂願景工作坊</td>
                                                <td className="py-6 text-slate-500">2025/12/10</td>
                                                <td className="py-6 font-bold text-slate-900">$1,200</td>
                                                <td className="py-6">
                                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold">Completed</span>
                                                </td>
                                                <td className="py-6 text-right">
                                                    <button className="text-amber-600 hover:text-amber-700 font-bold text-xs hover:underline">查看詳情</button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </GlassCard>
                        <OrderDetailModal
                            isOpen={orderDetailModalOpen}
                            onClose={() => setOrderDetailModalOpen(false)}
                            order={selectedOrderForDetail}
                            onBook={handleGoToBookingFromOrder}
                        />
                    </div>
                );

            case 'settings':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                            <Settings className="w-6 h-6 text-amber-500" /> 帳號設定
                        </h2>

                        {/* Settings Tabs */}
                        <div className="flex gap-8 border-b border-slate-200">
                            {['個人檔案', '帳號安全', '通知設定', '連結帳號'].map((tab, idx) => (
                                <button key={tab} className={`pb-4 text-sm font-bold border-b-2 transition-all ${idx === 0 ? 'border-amber-500 text-amber-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <GlassCard className="p-8 bg-white/90">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-6">
                                <Sparkles className="w-5 h-5 text-amber-500" /> 靈魂基本資料
                            </h3>

                            <div className="flex flex-col md:flex-row gap-12 mb-12">
                                {/* Avatar */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-32 h-32 rounded-full bg-slate-100 border-4 border-white shadow-lg flex items-center justify-center text-4xl font-serif text-slate-400">
                                        {studentDetails.basic.name?.[0]}
                                    </div>
                                    <Button variant="outline" size="sm" className="text-xs">更換頭像</Button>
                                </div>

                                {/* Form */}
                                <div className="flex-grow space-y-6 max-w-2xl">
                                    <div className="space-y-2">
                                        <Label className="text-amber-800 font-bold">顯示名稱</Label>
                                        <Input defaultValue={studentDetails.basic.name} className="bg-white border-amber-100 focus:border-amber-500" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-amber-800 font-bold">原始靈 (Original Spirit)</Label>
                                        {studentDetails.basic.originalSpirit ? (
                                            <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-100 rounded-md text-amber-800 font-bold">
                                                <Sparkles className="w-4 h-4 text-amber-500" />
                                                {studentDetails.basic.originalSpirit}
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <Input disabled value="尚未連結原始靈" className="bg-slate-50 text-slate-400 border-dashed" />
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="whitespace-nowrap text-amber-600 border-amber-200 hover:bg-amber-50"
                                                    onClick={() => alert('導向預約原始靈探索頁面...')}
                                                >
                                                    立即預約
                                                </Button>
                                            </div>
                                        )}
                                        <p className="text-[10px] text-slate-400">* 連結原始靈後，此處將顯示您的靈魂本源名稱。</p>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-amber-800 font-bold flex items-center gap-2">
                                            <Compass className="w-4 h-4" /> 靈魂原型 (Soul Archetype)
                                        </Label>
                                        <div className="relative">
                                            <select className="w-full p-2 rounded-md border border-amber-100 bg-white font-bold text-slate-700 outline-none focus:ring-2 focus:ring-amber-200" defaultValue="赤鷹 (Red Eagle)">
                                                <option value="赤鷹 (Red Eagle)">赤鷹 (Red Eagle)</option>
                                                <option value="巨鯨 (Great Whale)">巨鯨 (Great Whale)</option>
                                                <option value="靈貓 (Mystic Cat)">靈貓 (Mystic Cat)</option>
                                            </select>
                                        </div>
                                        <div className="text-[10px] text-amber-600 font-bold mt-1 px-1">
                                            赤鷹: 行動熱情 | 風語: 連結共鳴 | 玄鹿: 穩定療癒 | 靈龜: 變革創新 | 星狐: 智慧適應
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label className="text-slate-500 font-bold flex gap-2"><Mail className="w-4 h-4" /> Email 帳號綁定</Label>
                                            <div className="flex gap-2">
                                                <Input defaultValue={studentDetails.basic.email} disabled className="bg-slate-50 text-slate-500" />
                                                <div className="px-3 py-2 bg-green-100 text-green-700 text-xs font-bold rounded flex items-center whitespace-nowrap">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" /> 已綁定
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-slate-500 font-bold flex gap-2"><Smartphone className="w-4 h-4" /> 手機號碼綁定</Label>
                                            <div className="flex gap-2">
                                                <Input placeholder="尚未綁定手機" className="bg-white border-amber-100" />
                                                <Button variant="outline" className="text-amber-600 border-amber-200 text-xs whitespace-nowrap">發送驗證碼</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-slate-100 pt-8 mb-8">
                                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-6">
                                    <Globe className="w-5 h-5 text-slate-400" /> 宇宙身分 (COSMIC ORIGINS)
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
                                    <div className="space-y-2">
                                        <Label className="font-bold text-slate-600">出生日期</Label>
                                        <Input type="date" defaultValue={studentDetails.basic.birthDate} className="bg-white border-slate-200" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="font-bold text-slate-600">出生時間</Label>
                                        <Input type="time" placeholder="--:--" className="bg-white border-slate-200" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="font-bold text-slate-600">出生城市</Label>
                                        <Input placeholder="例：台北市" className="bg-white border-slate-200" />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                                    <Shield className="w-3 h-3" />
                                    此資訊僅用於生成您的星盤或人類圖解析，我們將嚴格保密。
                                </div>
                            </div>

                            {/* Energy Profile Analysis - Restored */}
                            <div className="mb-12">
                                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-6">
                                    <Activity className="w-5 h-5 text-slate-400" /> 尋秘豫靈魂密碼 (SOUL ENERGY CODE)
                                </h3>

                                <GlassCard className="p-8 bg-slate-900 text-white border-none relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-16 -mb-16" />

                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-8">
                                            <div>
                                                <h4 className="text-2xl font-serif font-bold mb-1">您的能量組合分析</h4>
                                                <p className="text-slate-400 text-sm">根據您的出生資訊計算</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">詳細報告</Button>
                                                <Button className="bg-white text-slate-900 hover:bg-slate-100 font-bold">前往購買能量幣</Button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Primary Energy */}
                                            <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm flex items-center gap-6">
                                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400/80 to-amber-600/80 flex items-center justify-center text-3xl font-serif font-bold text-white shadow-lg border-2 border-amber-200/50">
                                                    {studentDetails.energyProfile.primary.number}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="px-2 py-0.5 bg-amber-900/50 text-amber-200 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-700/50">ROSE GOLD</span>
                                                        <span className="text-amber-200 text-xs font-bold">先天主能量</span>
                                                    </div>
                                                    <h5 className="text-2xl font-serif font-bold mb-2">{studentDetails.energyProfile.primary.name}</h5>
                                                    <p className="text-slate-400 text-sm leading-relaxed">{studentDetails.energyProfile.primary.desc}</p>
                                                </div>
                                            </div>

                                            {/* Secondary Energy */}
                                            <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm flex items-center gap-6">
                                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-400/80 to-slate-600/80 flex items-center justify-center text-3xl font-serif font-bold text-white shadow-lg border-2 border-slate-300/30">
                                                    {studentDetails.energyProfile.secondary.number}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-600">SILVER</span>
                                                        <span className="text-slate-300 text-xs font-bold">補足能量</span>
                                                    </div>
                                                    <h5 className="text-2xl font-serif font-bold mb-2">{studentDetails.energyProfile.secondary.name}</h5>
                                                    <p className="text-slate-400 text-sm leading-relaxed">{studentDetails.energyProfile.secondary.desc}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-6 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 flex gap-4 items-start">
                                            <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                                            <div>
                                                <h6 className="font-bold text-amber-100 mb-1">尋秘豫・人生基底引導：</h6>
                                                <p className="text-slate-400 text-sm leading-relaxed">
                                                    「您已經很努力了，但 <span className="text-white font-bold">{studentDetails.energyProfile.secondary.name}</span> 的能量不足可能正在拖慢您的腳步。建議先配戴 <span className="text-white font-bold">銀幣 {studentDetails.energyProfile.secondary.number} 號</span> 穩住基底，再以 <span className="text-amber-400 font-bold">玫瑰金 {studentDetails.energyProfile.primary.number} 號</span> 放大您的天賦。」
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </GlassCard>
                            </div>

                            {/* Interests - Restored */}
                            <div className="mb-12">
                                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-6">
                                    <Gem className="w-5 h-5 text-slate-400" /> 探索領域 (INTERESTS)
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {studentDetails.interests.map(interest => (
                                        <div key={interest} className={`px-4 py-2 rounded-full border text-sm font-bold cursor-pointer transition-all ${['占星學', '人類圖', '塔羅占卜', '希塔療癒'].includes(interest) ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-white text-slate-600 border-slate-200 hover:border-amber-200 hover:text-amber-600'}`}>
                                            {interest}
                                        </div>
                                    ))}
                                    <div className="px-4 py-2 rounded-full border border-dashed border-slate-300 text-slate-400 text-sm font-bold cursor-pointer hover:border-amber-300 hover:text-amber-600 flex items-center gap-1">
                                        <Plus className="w-3 h-3" /> 自訂
                                    </div>
                                </div>
                            </div>

                            {/* Manifestation Intention - Restored */}
                            <div className="mb-8">
                                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-700 mb-6">
                                    <Activity className="w-5 h-5 text-slate-400" /> 顯化願景 (MANIFESTATION INTENTION)
                                </h3>
                                <div className="bg-amber-50/50 p-6 rounded-xl border border-amber-100">
                                    <textarea
                                        className="w-full bg-transparent border-none text-slate-700 font-medium text-lg leading-relaxed resize-none focus:ring-0 placeholder:text-slate-400"
                                        rows={4}
                                        defaultValue={studentDetails.manifestation}
                                    />
                                </div>
                            </div>
                        </GlassCard>
                    </div>
                );
            case 'appointments':
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                            <Calendar className="w-6 h-6 text-amber-500" />
                            預約紀錄
                        </h2>
                        <GlassCard className="p-12 flex flex-col items-center justify-center text-slate-400">
                            <Clock className="w-12 h-12 mb-4 opacity-20" />
                            <p>目前沒有預約記錄</p>
                        </GlassCard>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">MEMBER AREA</div>
                        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                            會員專屬空間
                        </h1>
                        <p className="text-slate-500">
                            歡迎回來，親愛的靈魂旅人。
                        </p>
                    </div>
                    <Button variant="outline" className="border-amber-200 text-amber-700 hover:bg-amber-50 gap-2 mb-2" onClick={handleLogout}>
                        <LogOut className="w-4 h-4" /> 登出
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <GlassCard className="p-6 sticky top-24 border-amber-100/50 bg-white/60">
                            <nav className="space-y-6">
                                <NavItem icon={LayoutDashboard} active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>總覽儀表板</NavItem>

                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">我的學習</div>
                                    <NavItem icon={BookOpen} active={activeTab === 'courses'} onClick={() => setActiveTab('courses')}>我的課程</NavItem>
                                    <NavItem icon={ShoppingBag} active={activeTab === 'orders'} onClick={() => setActiveTab('orders')}>訂單記錄</NavItem>
                                    <NavItem icon={Users} active={activeTab === 'registration'} onClick={() => setActiveTab('registration')}>課程報名</NavItem>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">靈魂旅程</div>
                                    <NavItem icon={Activity} active={activeTab === 'results'} onClick={() => setActiveTab('results')}>測驗結果</NavItem>
                                    <NavItem icon={Award} active={activeTab === 'achievements'} onClick={() => setActiveTab('achievements')}>靈魂成就</NavItem>
                                    <NavItem icon={Calendar} active={activeTab === 'appointments'} onClick={() => setActiveTab('appointments')}>預約紀錄</NavItem>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">帳號管理</div>
                                    <NavItem icon={Settings} active={activeTab === 'settings'} onClick={() => setActiveTab('settings')}>帳號設定</NavItem>
                                </div>
                            </nav>
                        </GlassCard>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Render Content Logic Here - reusing existing logic structure but switching cases */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
            {/* Booking Modal */}
            {
                selectedVoucherForBooking && (
                    <BookingModal
                        isOpen={bookingModalOpen}
                        onClose={() => setBookingModalOpen(false)}
                        voucher={selectedVoucherForBooking}
                        onSuccess={handleBookingSuccess}
                    />
                )
            }
        </Layout >
    );
};

// Helper Components
const NavItem = ({ children, icon: Icon, active = false, onClick }: any) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${active ? 'bg-amber-100 text-amber-800 shadow-sm translate-x-1' : 'text-slate-600 hover:bg-amber-50 hover:text-amber-700 hover:translate-x-1'}`}
    >
        <Icon className={`w-4 h-4 ${active ? 'text-amber-600' : 'text-slate-400'}`} />
        {children}
    </button>
);

export default MemberDashboard;
