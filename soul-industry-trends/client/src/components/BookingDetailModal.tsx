import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Calendar, Clock, FileText, User, CheckCircle2, Circle } from 'lucide-react';

interface BookingDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    booking: any;
    onConfirm?: () => void;
    onReschedule?: (times: string[]) => void;
}

const BookingDetailModal: React.FC<BookingDetailModalProps> = ({ isOpen, onClose, booking, onConfirm, onReschedule }) => {
    const [isRescheduling, setIsRescheduling] = React.useState(false);
    const [proposedTimes, setProposedTimes] = React.useState(['', '', '']);

    if (!isOpen || !booking) return null;

    // Determine type: Course or Consultation (Booking)
    // Courses usually have 'attendanceStatus' or 'progress' or strictly defined type like 'Workshop'
    // Bookings usually have 'client', 'voucherTitle', or come from 'appointments'

    // We treat it as a Course if it has an ID that looks like a course ID (number) from memberCourses
    // or if it has 'attendanceStatus' field (we will map this in Dashboard)
    const isCourse = booking.category === 'Course' || booking.type === 'Workshop' || booking.type === 'Online Course';

    // Mock/Real Check
    const isMock = !booking.isMyBooking;

    // -- Date Parsing Logic --
    // Handle various date formats: "2026/02/10", "2026-02-14 14:00", Date object, or ISO string
    let dateStr = 'Invalid Date';
    let timeStr = '全天';

    try {
        const rawTime = booking.time || booking.date || booking.selectedDate;
        if (rawTime) {
            // Check if YYYY/MM/DD format (common in this app)
            if (typeof rawTime === 'string' && rawTime.includes('/')) {
                dateStr = rawTime;
            } else {
                const dateObj = new Date(rawTime);
                if (!isNaN(dateObj.getTime())) {
                    dateStr = dateObj.toLocaleDateString('zh-TW');

                    // Extract time if available
                    if (rawTime.includes(':')) {
                        // If string has time part
                        const parts = rawTime.split(' ');
                        if (parts.length > 1) timeStr = parts[1];
                    } else if (booking.selectedTime) {
                        timeStr = booking.selectedTime;
                    }
                }
            }
        }

        // Override time if specific field exists
        if (booking.time && booking.time.includes(':') && !booking.time.includes('-')) {
            // likely "14:00" or "2026-02-14 14:00"
            const parts = booking.time.split(' ');
            if (parts.length > 1) timeStr = parts[1];
            else if (booking.time.includes(':')) timeStr = booking.time;
        }
    } catch (e) {
        console.error("Date parse error", e);
    }

    const title = booking.title || booking.voucherTitle || booking.type;
    const lecturer = booking.instructor || booking.lecturerName || (booking.client === '陳小明' ? '王老師' : '李老師');
    const student = booking.studentName || booking.client || '我';
    const status = booking.status || 'Confirmed';

    // Questionnaire data
    const questionnaire = booking.questionnaire || {
        mainConcern: isMock ? '模擬諮詢內容...' : '',
        expectations: '',
        previousExperience: '',
        additionalNotes: ''
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className={`p-6 text-white flex justify-between items-start ${isCourse ? 'bg-gradient-to-r from-indigo-500 to-blue-600' : 'bg-gradient-to-r from-amber-500 to-orange-600'}`}>
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                {isCourse ? <Calendar className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                {isCourse ? '課程詳情' : '預約詳情'}
                            </h2>
                            <div className="mt-1 text-white/80 text-sm opacity-90">
                                {isMock ? '系統記錄' : `編號 #${booking.id}`}
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                        {/* Status Banner */}
                        <div className={`p-3 rounded-lg flex items-center justify-between ${status === 'Pending' || status === 'Not Started' || status === 'Rescheduling'
                                ? 'bg-yellow-50 text-yellow-800 border border-yellow-200'
                                : 'bg-green-50 text-green-800 border border-green-200'
                            }`}>
                            <span className="font-bold flex items-center gap-2 text-sm">
                                {status === 'Pending' ? '⏳ 待確認' :
                                    status === 'Rescheduling' ? '🔄 改期中' :
                                        status === 'Not Started' ? '📅 尚未開始' :
                                            status === 'Completed' ? '✅ 已完成' :
                                                status === 'Available' ? '🎫 可使用' :
                                                    '✅ 已確認'}
                            </span>
                            <span className="text-xs opacity-75">
                                {isCourse ? (status === 'Completed' ? '恭喜完課' : '準時出席') : '已通知講師'}
                            </span>
                        </div>

                        {/* Details List */}
                        <div className="space-y-4">
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500 text-sm flex items-center gap-2"><FileText className="w-3 h-3" /> 項目名稱</span>
                                <span className="font-bold text-slate-800 text-right text-sm">{title}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500 text-sm flex items-center gap-2"><User className="w-3 h-3" /> {isCourse ? '授課講師' : '諮詢老師'}</span>
                                <span className="font-bold text-slate-800 text-sm">{lecturer}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500 text-sm flex items-center gap-2"><Calendar className="w-3 h-3" /> {isCourse ? '上課日期' : '預約日期'}</span>
                                <span className="font-bold text-slate-800 text-sm">{dateStr}</span>
                            </div>
                            {!isCourse && (
                                <div className="flex justify-between border-b border-slate-100 pb-2">
                                    <span className="text-slate-500 text-sm flex items-center gap-2"><Clock className="w-3 h-3" /> 預約時段</span>
                                    <span className="font-bold text-amber-600 text-sm">{timeStr}</span>
                                </div>
                            )}
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                <span className="text-slate-500 text-sm flex items-center gap-2"><User className="w-3 h-3" /> {isCourse ? '學員姓名' : '預約學員'}</span>
                                <span className="font-bold text-slate-800 text-sm">{student}</span>
                            </div>
                        </div>

                        {/* Course Specific: Attendance / Progress */}
                        {isCourse && (
                            <div className="bg-indigo-50 rounded-xl p-4 space-y-3">
                                <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">學習狀況</div>
                                <div className="flex justify-between items-center bg-white p-3 rounded border border-indigo-100">
                                    <span className="text-sm text-slate-600">出席/完課狀況</span>
                                    <span className="text-sm font-bold text-indigo-700 flex items-center gap-2">
                                        {status === 'Completed' ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                                        {status === 'Completed' ? '已出席' : '未開始'}
                                    </span>
                                </div>
                                {booking.progress !== undefined && (
                                    <div>
                                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                                            <span>學習進度</span>
                                            <span>{booking.progress}%</span>
                                        </div>
                                        <div className="h-2 bg-indigo-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500" style={{ width: `${booking.progress}%` }} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Consultation Specific: Questionnaire & Alignment */}
                        {!isCourse && (
                            <div className="space-y-4">
                                {/* Questionnaire */}
                                <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">問卷記錄</div>

                                    <div>
                                        <div className="text-xs text-slate-500 mb-1">主要問題</div>
                                        <p className="text-sm text-slate-800 bg-white p-3 rounded border border-slate-200">
                                            {questionnaire.mainConcern || '未填寫'}
                                        </p>
                                    </div>

                                    {booking.isMyBooking && (
                                        <>
                                            {questionnaire.expectations && (
                                                <div>
                                                    <div className="text-xs text-slate-500 mb-1">諮詢期望</div>
                                                    <p className="text-sm text-slate-700">{questionnaire.expectations}</p>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>

                                {/* Reschedule Input Section */}
                                {isRescheduling && (
                                    <div className="bg-orange-50 rounded-xl p-4 space-y-3 border border-orange-100 animate-in fade-in slide-in-from-bottom-2">
                                        <div className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">
                                            請提供三個建議時段
                                        </div>
                                        <div className="space-y-2">
                                            {proposedTimes.map((time, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <span className="text-xs text-orange-400 font-bold w-4">{index + 1}.</span>
                                                    <input
                                                        type="text" // Using text for flexibility in this mock, ideally datetime-local
                                                        placeholder="例如：2026/02/16 14:00"
                                                        className="flex-1 text-sm p-2 rounded border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
                                                        value={time}
                                                        onChange={(e) => {
                                                            const newTimes = [...proposedTimes];
                                                            newTimes[index] = e.target.value;
                                                            setProposedTimes(newTimes);
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Post-Consultation Alignment (Mock) */}
                                {status === 'Confirmed' && (
                                    <div className="bg-amber-50 rounded-xl p-4 space-y-3 border border-amber-100">
                                        <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2 flex items-center gap-2">
                                            <FileText className="w-3 h-3" /> 諮詢後對焦內容
                                        </div>
                                        <p className="text-sm text-slate-700 leading-relaxed">
                                            {booking.alignmentNote || '（尚無對焦紀錄，諮詢結束後將由講師更新）'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-slate-100 p-4 bg-slate-50 flex justify-end shrink-0">
                        {isRescheduling ? (
                            <>
                                <Button
                                    onClick={() => setIsRescheduling(false)}
                                    variant="outline"
                                    className="mr-2"
                                >
                                    取消
                                </Button>
                                <Button
                                    onClick={() => {
                                        if (onReschedule && proposedTimes.some(t => t)) {
                                            onReschedule(proposedTimes.filter(t => t));
                                            setIsRescheduling(false);
                                        } else {
                                            alert('請至少填寫一個建議時段');
                                        }
                                    }}
                                    className="bg-orange-600 text-white hover:bg-orange-700"
                                >
                                    發送改期建議
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button onClick={onClose} variant="outline" className="mr-2">關閉</Button>
                                {!isCourse && (
                                    <div className="flex gap-2">
                                        {status === 'Pending' && onConfirm && onReschedule ? (
                                            <>
                                                <Button
                                                    onClick={() => setIsRescheduling(true)}
                                                    variant="outline"
                                                    className="border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                                                >
                                                    改期
                                                </Button>
                                                <Button
                                                    onClick={onConfirm}
                                                    className="bg-green-600 text-white hover:bg-green-700"
                                                >
                                                    <CheckCircle2 className="w-4 h-4 mr-2" />
                                                    確認預約
                                                </Button>
                                            </>
                                        ) : (
                                            <Button className="bg-slate-900 text-white hover:bg-slate-800">
                                                聯繫客服
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default BookingDetailModal;
