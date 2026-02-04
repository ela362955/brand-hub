import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { LECTURERS } from '@/data/lecturers';

const lecturers = LECTURERS;

import { Link } from 'wouter';

const Lecturers = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-[#fffdf5] text-slate-800 relative overflow-hidden">
                {/* Background Gradients - Matches Home.tsx for seamless transition */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-100/40 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-yellow-100/40 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-4 py-32 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-24"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-white/50 border border-purple-100 text-purple-600 text-xs font-bold tracking-[0.2em] mb-6 uppercase shadow-sm">
                            Our Experts
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 text-slate-900 tracking-tight">
                            匯聚頂尖靈魂導師
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                            靈域共創局，是頂尖導師彼此共振的場域。<br />
                            我們不提供標準答案，而是陪你找到自己的節奏。
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {lecturers.map((lecturer, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <GlassCard className="h-full flex flex-col group hover:shadow-2xl transition-all duration-500 overflow-hidden border-white/60 bg-white/40 backdrop-blur-md">
                                    <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                                        {/* Image Display */}
                                        <img
                                            src={lecturer.avatar}
                                            alt={lecturer.name}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            onError={(e) => {
                                                // Fallback if image fails (for placeholders like yuzhen/xuanyu which we didn't generate yet)
                                                e.currentTarget.style.display = 'none';
                                                e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent z-10" />

                                        {/* Fallback Initials (Hidden by default unless image error) */}
                                        <div className="absolute inset-0 flex items-center justify-center text-slate-300 bg-slate-50 hidden">
                                            <span className="font-serif text-4xl opacity-20 italic">{lecturer.name[0]}</span>
                                        </div>

                                        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold shadow-sm tracking-widest uppercase border border-white/50 text-slate-600">
                                            {lecturer.title}
                                        </div>
                                    </div>

                                    <div className="p-8 flex-grow flex flex-col">
                                        <h3 className="text-2xl font-serif font-bold mb-3 text-slate-900 group-hover:text-purple-700 transition-colors">{lecturer.name}</h3>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {lecturer.tags.map(tag => (
                                                <span key={tag} className="text-[10px] px-2 py-1 rounded bg-white/50 text-slate-500 font-medium border border-slate-100">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>

                                        <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow font-light border-t border-slate-100 pt-6">
                                            {lecturer.desc}
                                        </p>

                                        <div className="mt-auto">
                                            <Link href={`/lecturers/${lecturer.id}`} className="w-full py-3 rounded-full border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg">
                                                查看個人主頁 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Lecturers;
