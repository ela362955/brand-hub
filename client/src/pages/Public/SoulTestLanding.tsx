import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Star, ArrowRight, Zap, Target, BookOpen, Quote, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

const SoulTestLanding = () => {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white">
                <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-violet-100 text-violet-600 text-sm font-medium mb-6">
                            原始靈探索系統
                        </span>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                            妳是否曾經問過自己：<br />
                            <span className="text-violet-600">「我到底是誰？我該往哪裡去？」</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12">
                            每個人出生時，都帶著獨特的靈魂能量原型。<br className="hidden md:block" />
                            這一套測驗，將幫助妳揭開靈魂的出廠設定，看見卡點，並找回天賦。
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-violet-600 hover:bg-violet-700 shadow-xl shadow-violet-200">
                                <Sparkles className="mr-2 h-5 w-5" /> 立即開始測驗 (NT$600)
                            </Button>
                            <Link href="/">
                                <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg border-slate-300 text-slate-600 hover:bg-slate-50">
                                    了解更多
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Visual Elements */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-fuchsia-100/60 rounded-full blur-[100px] -z-10 mix-blend-multiply" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-100/60 rounded-full blur-[100px] -z-10 mix-blend-multiply" />
            </section>

            {/* Why This Test? */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-50 flex items-center justify-center p-8">
                                {/* Illustration Placeholder */}
                                <div className="text-violet-300 font-serif text-9xl font-bold opacity-30">Soul</div>
                            </div>
                            <GlassCard className="absolute -bottom-6 -right-6 max-w-xs p-6 animate-float">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                                    <span className="font-bold text-slate-800">準確率高達 90%</span>
                                </div>
                                <p className="text-slate-500 text-sm">"這是我做過最準的測驗，完全說中了我內心的糾結！"</p>
                            </GlassCard>
                        </div>

                        <div className="space-y-8">
                            <h2 className="text-3xl font-serif font-bold text-slate-800">
                                這不僅僅是一個心理測驗，<br />
                                更是<span className="text-violet-600">靈魂的使用說明書</span>。
                            </h2>
                            <div className="space-y-6">
                                {[
                                    { title: "看見妳的「原廠設定」", desc: "了解妳為什麼總是這樣想、這樣做？" },
                                    { title: "解開關係中的「慣性迴圈」", desc: "為什麼總是愛上同一種人？為什麼跟家人總是吵一樣的事？" },
                                    { title: "找到事業與財富的「順流點」", desc: "妳不需要模仿別人，只需要用對妳的天賦。" }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-violet-50 flex items-center justify-center text-violet-600">
                                            <Target className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-800 mb-1">{item.title}</h3>
                                            <p className="text-slate-600">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What You Get */}
            <section className="py-24 bg-[#FDFBF7]">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-serif font-bold text-slate-800 mb-16">測驗後，妳將獲得什麼？</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mb-6">
                                <Zap className="w-7 h-7" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">專屬靈魂角色</h3>
                            <p className="text-slate-500 text-sm">得知妳是 20 種原始靈角色中的哪一位？（如：光之守護者、深海織夢者...）</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="w-14 h-14 mx-auto rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-6">
                                <BookOpen className="w-7 h-7" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">完整解析報告</h3>
                            <p className="text-slate-500 text-sm">包含內在特質、情感模式、盲點提醒與成長建議的詳細說明。</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="w-14 h-14 mx-auto rounded-full bg-sky-50 text-sky-500 flex items-center justify-center mb-6">
                                <Star className="w-7 h-7" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">生活實踐練習</h3>
                            <p className="text-slate-500 text-sm">獲得當下可以立即執行的轉化練習，讓改變真實發生。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-12 text-white text-center relative overflow-hidden">
                        <Quote className="w-12 h-12 text-white/20 absolute top-8 left-8" />
                        <p className="text-2xl md:text-3xl font-serif font-medium leading-relaxed mb-8 relative z-10">
                            "這不僅僅是測驗，這是一次跟自己和解的過程。我看著報告流淚，因為終於有人懂我這幾年是怎麼撐過來的。"
                        </p>
                        <div className="font-bold text-lg text-violet-100">— 來自一位使用者真實的回饋</div>

                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-slate-900 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8">
                        準備好遇見真實的自己了嗎？
                    </h2>
                    <Button
                        size="lg"
                        className="rounded-full px-12 py-8 text-xl bg-white text-violet-900 hover:bg-slate-100 shadow-2xl font-bold"
                    >
                        開始測驗・看見光
                    </Button>
                    <p className="text-slate-500 mt-6 text-sm">
                        *測驗時間約 5-8 分鐘，請在安靜的環境下進行。
                    </p>
                </div>
            </section>
        </Layout>
    );
};

export default SoulTestLanding;
