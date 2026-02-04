import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, PenTool, CheckSquare, ChevronRight, Lock } from 'lucide-react';
import { QuestTask } from '@/lib/courseData';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button'; // Assuming Shadcn UI Button exists or use HTML button

interface DailyMissionCardProps {
    day: number;
    title: string;
    tasks: QuestTask[];
    onTaskComplete: (taskId: string, input?: string) => void;
}

const DailyMissionCard: React.FC<DailyMissionCardProps> = ({ day, title, tasks, onTaskComplete }) => {
    const [activeTab, setActiveTab] = useState<'learn' | 'reflect' | 'act'>('learn');
    const [reflectionInput, setReflectionInput] = useState('');

    const currentTask = tasks.find(t => t.type === 'video') || tasks[0];

    // Helper to check if previous steps are done
    const isStepAvailable = (type: string) => {
        if (type === 'learn') return true;
        if (type === 'reflect') return tasks.find(t => t.type === 'video')?.completed;
        if (type === 'act') return tasks.find(t => t.type === 'reflection')?.completed;
        return false;
    };

    const handleComplete = (task: QuestTask) => {
        if (task.type === 'reflection' && reflectionInput.length < 10) {
            alert("請至少寫下 10 個字的心得");
            return;
        }
        onTaskComplete(task.id, task.type === 'reflection' ? reflectionInput : undefined);

        // Auto advance
        if (task.type === 'video') setActiveTab('reflect');
        if (task.type === 'reflection') setActiveTab('act');
    };

    return (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-100 min-h-[600px] flex flex-col">
            {/* Header */}
            <div className="bg-slate-900 text-white p-8">
                <div className="flex items-center gap-3 mb-2 opacity-80">
                    <span className="text-xs font-bold tracking-[0.2em] uppercase">Day {day} Mission</span>
                </div>
                <h2 className="text-3xl font-serif font-bold">{title}</h2>
            </div>

            {/* Tabs Navigation */}
            <div className="flex border-b border-stone-200">
                {[
                    { id: 'learn', icon: PlayCircle, label: '1. Learn' },
                    { id: 'reflect', icon: PenTool, label: '2. Reflect' },
                    { id: 'act', icon: CheckSquare, label: '3. Act' }
                ].map((tab) => {
                    const available = isStepAvailable(tab.id);
                    const task = tasks.find(t => t.type === (tab.id === 'video' ? 'video' : tab.id === 'reflection' ? 'reflect' : 'action') as any); // Type mapping hack or strict match
                    // Correction: tasks types are 'video', 'reflection', 'action'. Tab ids: 'learn', 'reflect', 'act'.
                    const taskType = tab.id === 'learn' ? 'video' : tab.id === 'reflect' ? 'reflection' : 'action';
                    const targetTask = tasks.find(t => t.type === taskType);
                    const isCompleted = targetTask?.completed;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => available && setActiveTab(tab.id as any)}
                            className={cn(
                                "flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all relative",
                                activeTab === tab.id ? "text-amber-600 bg-amber-50" : "text-stone-400 hover:bg-stone-50",
                                !available && "opacity-50 cursor-not-allowed"
                            )}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                            {isCompleted && <div className="absolute top-2 right-1/4 w-2 h-2 bg-green-500 rounded-full" />}
                            {activeTab === tab.id && (
                                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600" />
                            )}
                        </button>
                    )
                })}
            </div>

            {/* Content Area */}
            <div className="flex-1 p-8 bg-[#fffdf5]">
                <AnimatePresence mode="wait">
                    {activeTab === 'learn' && (
                        <motion.div
                            key="learn"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="h-full flex flex-col"
                        >
                            <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg mb-6 relative group cursor-pointer"
                                onClick={() => handleComplete(tasks.find(t => t.type === 'video')!)}
                            >
                                {/* Mock Video Player */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <PlayCircle className="w-10 h-10 text-white fill-white" />
                                    </div>
                                </div>
                                <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000" className="opacity-60 object-cover w-full h-full" alt="Video thumbnail" />
                            </div>
                            <div className="mt-auto">
                                <h3 className="font-bold text-xl mb-2">{tasks.find(t => t.type === 'video')?.title}</h3>
                                <p className="text-stone-500 text-sm mb-6">觀看影片以解鎖下一階段。</p>
                                <Button
                                    className={cn("w-full py-6 text-lg", tasks.find(t => t.type === 'video')?.completed ? "bg-green-600 hover:bg-green-700" : "bg-slate-900")}
                                    onClick={() => handleComplete(tasks.find(t => t.type === 'video')!)}
                                >
                                    {tasks.find(t => t.type === 'video')?.completed ? "已完成 (重播)" : "完成學習"}
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'reflect' && (
                        <motion.div
                            key="reflect"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="h-full flex flex-col"
                        >
                            <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-sm flex-1">
                                <h3 className="font-serif text-2xl font-bold text-slate-800 mb-6 flex gap-3">
                                    <PenTool className="w-8 h-8 text-amber-500" /> 靈魂提問
                                </h3>
                                <p className="text-lg font-medium text-slate-700 mb-6 italic">
                                    "{tasks.find(t => t.type === 'reflection')?.content || tasks.find(t => t.type === 'reflection')?.title}"
                                </p>
                                <textarea
                                    className="w-full h-[200px] p-4 bg-stone-50 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-200 focus:outline-none resize-none font-serif text-lg leading-relaxed text-slate-700 placeholder:text-slate-300"
                                    placeholder="在這裡寫下你的覺察..."
                                    value={reflectionInput}
                                    onChange={(e) => setReflectionInput(e.target.value)}
                                    disabled={tasks.find(t => t.type === 'reflection')?.completed}
                                />
                            </div>
                            <div className="mt-6">
                                <Button
                                    className={cn("w-full py-6 text-lg", tasks.find(t => t.type === 'reflection')?.completed ? "bg-green-600" : "bg-amber-600 hover:bg-amber-700")}
                                    onClick={() => handleComplete(tasks.find(t => t.type === 'reflection')!)}
                                    disabled={tasks.find(t => t.type === 'reflection')?.completed}
                                >
                                    {tasks.find(t => t.type === 'reflection')?.completed ? "已儲存筆記" : "儲存並繼續"}
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'act' && (
                        <motion.div
                            key="act"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="h-full flex flex-col justify-center items-center text-center p-8"
                        >
                            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                                <CheckSquare className="w-12 h-12 text-amber-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">今日行動任務</h3>
                            <p className="text-xl text-slate-600 mb-12 max-w-md">
                                {tasks.find(t => t.type === 'action')?.content}
                            </p>

                            <Button
                                className={cn("px-12 py-8 text-xl rounded-full transition-all transform hover:scale-105", tasks.find(t => t.type === 'action')?.completed ? "bg-green-500 hover:bg-green-600 shadow-green-200" : "bg-slate-900 hover:bg-slate-800 shadow-xl")}
                                onClick={() => handleComplete(tasks.find(t => t.type === 'action')!)}
                            >
                                {tasks.find(t => t.type === 'action')?.completed ? "任務已完成！" : "我已完成任務"}
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default DailyMissionCard;
