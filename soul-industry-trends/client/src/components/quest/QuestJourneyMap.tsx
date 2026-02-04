import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, Play, Star } from 'lucide-react';
import { QuestDay } from '@/lib/courseData';
import { cn } from '@/lib/utils';

interface QuestJourneyMapProps {
    days: QuestDay[];
    currentDay: number;
    onSelectDay: (day: number) => void;
}

const QuestJourneyMap: React.FC<QuestJourneyMapProps> = ({ days, currentDay, onSelectDay }) => {
    return (
        <div className="relative py-8 px-4 overflow-hidden">
            {/* Connection Line */}
            <div className="absolute left-[30px] top-0 bottom-0 w-1 bg-stone-200" />

            <div className="space-y-8 relative z-10">
                {days.map((dayData, index) => {
                    const isLocked = dayData.state === 'locked';
                    const isCompleted = dayData.state === 'completed';
                    const isActive = dayData.day === currentDay;

                    return (
                        <div
                            key={dayData.day}
                            className={cn(
                                "flex items-start gap-4 transition-all duration-300",
                                isLocked ? "opacity-60 grayscale" : "opacity-100",
                                isActive ? "scale-[1.02]" : "hover:scale-[1.01]"
                            )}
                        >
                            {/* Node Icon */}
                            <button
                                onClick={() => !isLocked && onSelectDay(dayData.day)}
                                disabled={isLocked}
                                className={cn(
                                    "w-[52px] h-[52px] rounded-full flex items-center justify-center border-4 shadow-lg transition-all z-10 shrink-0",
                                    isActive ? "bg-amber-500 border-amber-200 text-white scale-110 shadow-amber-200" :
                                        isCompleted ? "bg-green-500 border-green-200 text-white" :
                                            isLocked ? "bg-stone-200 border-stone-300 text-stone-400 cursor-not-allowed" :
                                                "bg-white border-amber-200 text-amber-500 hover:border-amber-400"
                                )}
                            >
                                {isCompleted ? <Check size={24} strokeWidth={3} /> :
                                    isLocked ? <Lock size={20} /> :
                                        isActive ? <Play size={24} fill="currentColor" /> :
                                            <span className="font-bold text-lg">{dayData.day}</span>}
                            </button>

                            {/* Content Card */}
                            <div
                                onClick={() => !isLocked && onSelectDay(dayData.day)}
                                className={cn(
                                    "flex-1 p-5 rounded-2xl border transition-all cursor-pointer",
                                    isActive ? "bg-white border-amber-400 shadow-lg shadow-amber-100/50" :
                                        isLocked ? "bg-stone-50 border-stone-200 cursor-not-allowed" :
                                            "bg-white border-stone-200 hover:border-amber-200 hover:shadow-md"
                                )}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className={cn(
                                        "text-xs font-bold uppercase tracking-widest",
                                        isActive ? "text-amber-600" : "text-stone-400"
                                    )}>
                                        Day {dayData.day}
                                    </span>
                                    {isCompleted && <Star className="w-4 h-4 text-amber-400 fill-amber-400" />}
                                </div>
                                <h3 className={cn(
                                    "font-serif font-bold text-lg mb-1",
                                    isActive ? "text-slate-900" : "text-slate-700"
                                )}>
                                    {dayData.title}
                                </h3>
                                <p className="text-sm text-stone-500 line-clamp-2">
                                    {dayData.description}
                                </p>

                                <div className="mt-3 flex gap-2">
                                    {dayData.tasks.map(task => (
                                        <div
                                            key={task.id}
                                            className={cn(
                                                "w-2 h-2 rounded-full",
                                                task.completed ? "bg-green-400" : "bg-stone-200"
                                            )}
                                            title={task.title}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default QuestJourneyMap;
