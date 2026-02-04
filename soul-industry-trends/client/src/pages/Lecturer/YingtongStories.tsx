import React from 'react';
import YingtongLayout from './YingtongLayout';
import { motion } from 'framer-motion';
import { BookOpen, Lock } from 'lucide-react';

const YingtongStories = () => {
    // Generate 26 chapters placeholder
    const chapters = Array.from({ length: 26 }, (_, i) => ({
        id: i + 1,
        title: `Story ${i + 1}: The Journey Begins`,
        desc: "在這個章節中，我們將探索靈魂最初的渴望與恐懼，試著在混亂中找到一絲光亮...",
        locked: false // Unlocked for everyone
    }));

    return (
        <YingtongLayout>
            <div className="bg-white font-sans text-[#590D22]">
                {/* Hero */}
                <section className="bg-[#FEF4EA] py-20 text-center">
                    <div className="container mx-auto px-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            26 個故事
                        </motion.h1>
                        <p className="text-xl text-[#590D22]/70 max-w-2xl mx-auto">
                            每一天的練習，都是為了遇見更美好的自己。<br />
                            一個字母，一個故事，一段覺醒。
                        </p>
                    </div>
                </section>

                {/* Grid of Stories */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {chapters.map((chapter, idx) => (
                                <motion.div
                                    key={chapter.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className={`p-6 rounded-2xl border-2 transition-all cursor-pointer hover:-translate-y-1 ${chapter.locked ? 'border-slate-100 bg-slate-50 opacity-70' : 'border-[#FEF4EA] bg-white shadow-lg hover:border-[#DD7E7C]'}`}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-12 h-12 bg-[#FEF4EA] rounded-full flex items-center justify-center font-bold text-xl text-[#590D22]">
                                            {chapter.id}
                                        </div>
                                        {chapter.locked ? <Lock className="text-slate-300" /> : <BookOpen className="text-[#DD7E7C]" />}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{chapter.title}</h3>
                                    <p className="text-sm text-slate-500 line-clamp-3 mb-4">
                                        {chapter.desc}
                                    </p>
                                    <div className="text-right">
                                        <span className={`text-sm font-bold ${chapter.locked ? 'text-slate-400' : 'text-[#DD7E7C]'}`}>
                                            {chapter.locked ? 'Locked' : 'Read Story →'}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </YingtongLayout>
    );
};

export default YingtongStories;
