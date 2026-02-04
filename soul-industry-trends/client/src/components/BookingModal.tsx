import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Calendar, Clock, User, FileText, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBookings } from '@/contexts/BookingContext';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    voucher: {
        id: string;
        title: string;
        code: string;
    };
    onSuccess?: (booking: any) => void;
}

// Mock available time slots for lecturers
const generateTimeSlots = (date: Date) => {
    const slots = [];
    const hours = [10, 11, 14, 15, 16, 17];
    for (const hour of hours) {
        // Randomly mark some as unavailable for realism
        const isAvailable = Math.random() > 0.3;
        slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: isAvailable,
        });
    }
    return slots;
};

// Extract lecturer name from voucher title
const extractLecturerName = (title: string): string => {
    const match = title.match(/- (.+)$/);
    return match ? match[1] : '老師';
};

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, voucher, onSuccess }) => {
    const { createBooking } = useBookings();
    const [step, setStep] = useState<'date' | 'questionnaire' | 'confirm' | 'success'>('date');
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [timeSlots, setTimeSlots] = useState<{ time: string; available: boolean }[]>([]);

    // Questionnaire state
    const [questionnaire, setQuestionnaire] = useState({
        studentName: localStorage.getItem('soul_user_name') || '',
        studentEmail: '',
        mainConcern: '',
        expectations: '',
        previousExperience: '',
        additionalNotes: '',
    });

    const [createdBooking, setCreatedBooking] = useState<any>(null);

    const lecturerName = extractLecturerName(voucher.title);

    // Calendar helpers
    const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const startDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const handleDateSelect = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        if (date < new Date()) return; // Can't select past dates
        setSelectedDate(date);
        setTimeSlots(generateTimeSlots(date));
        setSelectedTime(null);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
    };

    const handleNextStep = () => {
        if (step === 'date' && selectedDate && selectedTime) {
            setStep('questionnaire');
        } else if (step === 'questionnaire') {
            if (questionnaire.studentName && questionnaire.mainConcern) {
                setStep('confirm');
            }
        }
    };

    const handleSubmit = () => {
        if (!selectedDate || !selectedTime) return;

        const booking = createBooking({
            voucherId: voucher.id,
            voucherTitle: voucher.title,
            lecturerName,
            studentName: questionnaire.studentName,
            studentEmail: questionnaire.studentEmail,
            selectedDate: selectedDate.toISOString(),
            selectedTime,
            questionnaire: {
                mainConcern: questionnaire.mainConcern,
                expectations: questionnaire.expectations,
                previousExperience: questionnaire.previousExperience,
                additionalNotes: questionnaire.additionalNotes,
            },
        });

        setCreatedBooking(booking);
        setStep('success');
        onSuccess?.(booking);
    };

    const handleClose = () => {
        setStep('date');
        setSelectedDate(null);
        setSelectedTime(null);
        setQuestionnaire({
            studentName: localStorage.getItem('soul_user_name') || '',
            studentEmail: '',
            mainConcern: '',
            expectations: '',
            previousExperience: '',
            additionalNotes: '',
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-[150] flex items-center justify-center p-4"
                onClick={handleClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-6 text-white">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-bold mb-1">預約諮詢</h2>
                                <p className="text-amber-100 text-sm">{voucher.title}</p>
                            </div>
                            <button onClick={handleClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Progress Steps */}
                        <div className="flex items-center gap-2 mt-6">
                            {['選擇時段', '填寫問卷', '確認預約'].map((label, idx) => (
                                <React.Fragment key={idx}>
                                    <div className={`flex items-center gap-2 ${(step === 'date' && idx === 0) ||
                                        (step === 'questionnaire' && idx === 1) ||
                                        (step === 'confirm' && idx === 2) ||
                                        (step === 'success' && idx === 2)
                                        ? 'text-white'
                                        : 'text-amber-200'
                                        }`}>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${(step === 'date' && idx === 0) ||
                                            (step === 'questionnaire' && idx === 1) ||
                                            (step === 'confirm' && idx === 2) ||
                                            (step === 'success' && idx === 2)
                                            ? 'bg-white text-amber-600'
                                            : 'bg-amber-400/50 text-white'
                                            }`}>
                                            {idx + 1}
                                        </div>
                                        <span className="text-sm hidden sm:inline">{label}</span>
                                    </div>
                                    {idx < 2 && <div className="flex-1 h-0.5 bg-amber-400/50" />}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 overflow-y-auto max-h-[60vh]">
                        <AnimatePresence mode="wait">
                            {/* Step 1: Date & Time Selection */}
                            {step === 'date' && (
                                <motion.div
                                    key="date"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* Calendar */}
                                        <div>
                                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-amber-500" />
                                                選擇日期
                                            </h3>
                                            <div className="border border-slate-200 rounded-xl p-4">
                                                <div className="flex justify-between items-center mb-4">
                                                    <button
                                                        onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                                                        className="p-1 hover:bg-slate-100 rounded"
                                                    >
                                                        <ChevronLeft className="w-5 h-5" />
                                                    </button>
                                                    <span className="font-bold text-slate-700">
                                                        {currentMonth.toLocaleString('zh-TW', { year: 'numeric', month: 'long' })}
                                                    </span>
                                                    <button
                                                        onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                                                        className="p-1 hover:bg-slate-100 rounded"
                                                    >
                                                        <ChevronRight className="w-5 h-5" />
                                                    </button>
                                                </div>
                                                <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500 mb-2">
                                                    {['日', '一', '二', '三', '四', '五', '六'].map(d => <div key={d}>{d}</div>)}
                                                </div>
                                                <div className="grid grid-cols-7 gap-1">
                                                    {Array(startDay(currentMonth)).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
                                                    {Array(daysInMonth(currentMonth)).fill(null).map((_, i) => {
                                                        const day = i + 1;
                                                        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                                                        const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                                                        const isSelected = selectedDate?.toDateString() === date.toDateString();
                                                        const isToday = date.toDateString() === new Date().toDateString();

                                                        return (
                                                            <button
                                                                key={day}
                                                                onClick={() => !isPast && handleDateSelect(day)}
                                                                disabled={isPast}
                                                                className={`p-2 text-sm rounded-lg transition-colors ${isPast
                                                                    ? 'text-slate-300 cursor-not-allowed'
                                                                    : isSelected
                                                                        ? 'bg-amber-500 text-white font-bold'
                                                                        : isToday
                                                                            ? 'bg-amber-100 text-amber-700 font-bold'
                                                                            : 'hover:bg-slate-100'
                                                                    }`}
                                                            >
                                                                {day}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Time Slots */}
                                        <div>
                                            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-amber-500" />
                                                選擇時段
                                            </h3>
                                            {selectedDate ? (
                                                <div className="space-y-2">
                                                    <p className="text-sm text-slate-500 mb-4">
                                                        {selectedDate.toLocaleDateString('zh-TW', { weekday: 'long', month: 'long', day: 'numeric' })}
                                                    </p>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {timeSlots.map(slot => (
                                                            <button
                                                                key={slot.time}
                                                                onClick={() => slot.available && handleTimeSelect(slot.time)}
                                                                disabled={!slot.available}
                                                                className={`p-3 rounded-xl text-sm font-medium transition-all ${!slot.available
                                                                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed line-through'
                                                                    : selectedTime === slot.time
                                                                        ? 'bg-amber-500 text-white shadow-lg'
                                                                        : 'bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-amber-700 border border-slate-200'
                                                                    }`}
                                                            >
                                                                {slot.time}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="h-40 flex items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-xl">
                                                    請先選擇日期
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 2: Questionnaire */}
                            {step === 'questionnaire' && (
                                <motion.div
                                    key="questionnaire"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                                        <p className="text-amber-800 text-sm">
                                            <strong>已選時段：</strong>{selectedDate?.toLocaleDateString('zh-TW')} {selectedTime}
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-amber-500" />
                                            諮詢前問卷
                                        </h3>

                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>您的姓名 *</Label>
                                                <Input
                                                    value={questionnaire.studentName}
                                                    onChange={e => setQuestionnaire({ ...questionnaire, studentName: e.target.value })}
                                                    placeholder="請輸入您的姓名"
                                                    className="bg-white"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>聯絡信箱</Label>
                                                <Input
                                                    type="email"
                                                    value={questionnaire.studentEmail}
                                                    onChange={e => setQuestionnaire({ ...questionnaire, studentEmail: e.target.value })}
                                                    placeholder="example@email.com"
                                                    className="bg-white"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>您想諮詢的主要問題是什麼？ *</Label>
                                            <textarea
                                                value={questionnaire.mainConcern}
                                                onChange={e => setQuestionnaire({ ...questionnaire, mainConcern: e.target.value })}
                                                placeholder="請描述您目前遇到的困擾或想要探索的方向..."
                                                className="w-full p-3 border border-slate-200 rounded-xl bg-white min-h-[100px] text-sm"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>您對這次諮詢有什麼期望？</Label>
                                            <textarea
                                                value={questionnaire.expectations}
                                                onChange={e => setQuestionnaire({ ...questionnaire, expectations: e.target.value })}
                                                placeholder="例如：希望能得到明確的方向指引、想了解自己的靈魂使命..."
                                                className="w-full p-3 border border-slate-200 rounded-xl bg-white min-h-[80px] text-sm"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>您之前是否有相關諮詢經驗？</Label>
                                            <textarea
                                                value={questionnaire.previousExperience}
                                                onChange={e => setQuestionnaire({ ...questionnaire, previousExperience: e.target.value })}
                                                placeholder="例如：曾做過塔羅牌占卜、參加過靈性工作坊..."
                                                className="w-full p-3 border border-slate-200 rounded-xl bg-white min-h-[60px] text-sm"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label>其他補充說明</Label>
                                            <textarea
                                                value={questionnaire.additionalNotes}
                                                onChange={e => setQuestionnaire({ ...questionnaire, additionalNotes: e.target.value })}
                                                placeholder="任何您想讓老師事先了解的資訊..."
                                                className="w-full p-3 border border-slate-200 rounded-xl bg-white min-h-[60px] text-sm"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Confirm */}
                            {step === 'confirm' && (
                                <motion.div
                                    key="confirm"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="font-bold text-slate-800 text-lg">確認預約資訊</h3>

                                    <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                                        <div className="flex justify-between border-b border-slate-200 pb-3">
                                            <span className="text-slate-500">諮詢項目</span>
                                            <span className="font-bold text-slate-800">{voucher.title}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-200 pb-3">
                                            <span className="text-slate-500">諮詢老師</span>
                                            <span className="font-bold text-slate-800">{lecturerName}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-200 pb-3">
                                            <span className="text-slate-500">預約時間</span>
                                            <span className="font-bold text-amber-600">
                                                {selectedDate?.toLocaleDateString('zh-TW')} {selectedTime}
                                            </span>
                                        </div>
                                        <div className="flex justify-between border-b border-slate-200 pb-3">
                                            <span className="text-slate-500">預約者</span>
                                            <span className="font-bold text-slate-800">{questionnaire.studentName}</span>
                                        </div>
                                        <div className="pt-2">
                                            <span className="text-slate-500 text-sm">諮詢問題摘要</span>
                                            <p className="text-slate-700 mt-1 text-sm bg-white p-3 rounded-lg border border-slate-100">
                                                {questionnaire.mainConcern}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-sm text-amber-800">
                                        <strong>提示：</strong>提交後，系統將自動通知{lecturerName}老師您的預約請求與問卷內容。
                                    </div>
                                </motion.div>
                            )}

                            {/* Success */}
                            {step === 'success' && (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-8"
                                >
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-2">預約成功！</h3>
                                    <p className="text-slate-500 mb-6">
                                        已通知{lecturerName}老師，請等待確認通知。
                                    </p>
                                    <div className="bg-slate-50 rounded-xl p-4 text-left max-w-sm mx-auto space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">預約編號</span>
                                            <span className="font-mono font-bold text-slate-700">{createdBooking?.id}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">預約時間</span>
                                            <span className="font-bold text-amber-600">
                                                {selectedDate?.toLocaleDateString('zh-TW')} {selectedTime}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Footer */}
                    {step !== 'success' && (
                        <div className="border-t border-slate-100 p-6 flex justify-between">
                            {step !== 'date' ? (
                                <Button
                                    variant="outline"
                                    onClick={() => setStep(step === 'confirm' ? 'questionnaire' : 'date')}
                                >
                                    <ChevronLeft className="w-4 h-4 mr-1" /> 上一步
                                </Button>
                            ) : (
                                <div />
                            )}

                            {step === 'confirm' ? (
                                <Button
                                    className="bg-green-600 hover:bg-green-700 text-white px-8"
                                    onClick={handleSubmit}
                                >
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    確認預約
                                </Button>
                            ) : (
                                <Button
                                    className="bg-amber-600 hover:bg-amber-700 text-white px-8"
                                    onClick={handleNextStep}
                                    disabled={step === 'date' && (!selectedDate || !selectedTime)}
                                >
                                    下一步 <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                            )}
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="border-t border-slate-100 p-6 flex justify-center">
                            <Button onClick={handleClose} className="bg-slate-900 hover:bg-slate-800 text-white px-8">
                                完成
                            </Button>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default BookingModal;
