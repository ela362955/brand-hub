import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRoute } from 'wouter';
import { ArrowLeft, Menu } from 'lucide-react';
import { Link } from 'wouter';
import { REGISTRATION_COURSES } from '@/lib/courseData';
import QuestJourneyMap from '@/components/quest/QuestJourneyMap';
import DailyMissionCard from '@/components/quest/DailyMissionCard';
import { cn } from '@/lib/utils';

const QuestPlayer = () => {
    const [match, params] = useRoute("/courses/:id/learn");
    const courseId = match ? params.id : null;
    const course = REGISTRATION_COURSES.find(c => c.id === courseId);

    // State for the quest progress (Mocking database state)
    const [currentDay, setCurrentDay] = useState(1);
    const [questData, setQuestData] = useState(course?.quest);
    const [isSidebarOpen, setSideBarOpen] = useState(true);

    useEffect(() => {
        if (course?.quest) {
            setQuestData(course.quest);
        }
    }, [course]);

    if (!course || !questData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Course Not Found</h1>
                    <p className="text-slate-500 mb-4">The quest you are looking for does not exist.</p>
                    <Link href="/dashboard" className="text-amber-600 hover:underline">Return to Dashboard</Link>
                </div>
            </div>
        );
    }

    const activeDayData = questData.days.find(d => d.day === currentDay);

    const handleTaskComplete = (taskId: string, input?: string) => {
        // Update local state to show completion immediately
        const newDays = [...questData.days];
        const dayIndex = newDays.findIndex(d => d.day === currentDay);
        const taskIndex = newDays[dayIndex].tasks.findIndex(t => t.id === taskId);

        if (taskIndex >= 0) {
            newDays[dayIndex].tasks[taskIndex].completed = true;
            if (input) {
                console.log(`Saved reflection for task ${taskId}: ${input}`);
                // In real app, save to backend
            }

            // Check if day is complete (all tasks done)
            const allTasksDone = newDays[dayIndex].tasks.every(t => t.completed);
            if (allTasksDone) {
                newDays[dayIndex].state = 'completed';
                // Unlock next day mockup
                if (dayIndex + 1 < newDays.length) {
                    // newDays[dayIndex + 1].state = 'available'; // Usually locked until next day, but for demo we can unlock
                }
            }

            setQuestData({ ...questData, days: newDays });
        }
    };

    return (
        <div className="h-screen flex bg-[#fffdf5] overflow-hidden font-sans">
            {/* Sidebar - Map Navigation */}
            <div className={cn(
                "w-[400px] bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-20 shadow-xl",
                !isSidebarOpen && "-ml-[400px]"
            )}>
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-bold uppercase tracking-wider">
                        <ArrowLeft className="w-4 h-4" /> Exit
                    </Link>
                    <button onClick={() => setSideBarOpen(false)} className="md:hidden">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/50">
                    <div className="p-6">
                        <h2 className="font-serif font-bold text-2xl text-slate-900 mb-2">{course.title}</h2>
                        <p className="text-sm text-slate-500 mb-6">{questData.days.filter(d => d.state === 'completed').length} / {questData.totalDays} Days Completed</p>

                        <QuestJourneyMap
                            days={questData.days}
                            currentDay={currentDay}
                            onSelectDay={setCurrentDay}
                        />
                    </div>
                </div>
            </div>

            {/* Turn Toggle (Visible when closed) */}
            {!isSidebarOpen && (
                <button
                    onClick={() => setSideBarOpen(true)}
                    className="absolute top-4 left-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-slate-50"
                >
                    <Menu className="w-6 h-6 text-slate-700" />
                </button>
            )}

            {/* Main Content - Daily Mission */}
            <div className="flex-1 overflow-y-auto relative bg-[url('/images/subtle-noise.png')]">
                <div className="max-w-5xl mx-auto p-4 md:p-12 min-h-full flex flex-col justify-center">
                    {activeDayData ? (
                        <motion.div
                            key={activeDayData.day}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <DailyMissionCard
                                day={activeDayData.day}
                                title={activeDayData.title}
                                tasks={activeDayData.tasks}
                                onTaskComplete={handleTaskComplete}
                            />
                        </motion.div>
                    ) : (
                        <div className="text-center py-20">
                            <h2 className="text-2xl font-bold text-slate-300">Select a day to begin</h2>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuestPlayer;
