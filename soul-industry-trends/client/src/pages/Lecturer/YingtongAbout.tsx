import React from 'react';
import YingtongLayout from './YingtongLayout';
import { motion } from 'framer-motion';
import { Target, Heart, Sparkles, Youtube } from 'lucide-react';

const YingtongAbout = () => {
    return (
        <YingtongLayout>
            <div className="bg-white font-sans text-[#590D22]">
                {/* 1. Hero / Video Section */}
                <section className="relative pt-20 pb-20 bg-[#FEF4EA]">
                    <div className="container mx-auto px-4 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold mb-8"
                        >
                            關於映彤
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-[#590D22]/80 mb-12 max-w-2xl mx-auto"
                        >
                            從靈魂覺醒到落地實踐，這是一段關於愛、勇氣與回家的旅程。
                        </motion.p>

                        {/* Video Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="max-w-4xl mx-auto aspect-video bg-black/10 rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer"
                        >
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-all">
                                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
                                    <Youtube className="w-8 h-8 text-[#590D22]" />
                                </div>
                            </div>
                            {/* You would embed the actual video iframe here */}
                            <img src="/images/yingtong/about-video-cover.jpg" alt="Video Cover" className="w-full h-full object-cover" />
                        </motion.div>
                    </div>
                </section>

                {/* 2. Brand Story / Timeline */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row gap-16 items-center">
                            <div className="w-full md:w-1/2">
                                <h2 className="text-3xl font-bold mb-6">靈魂的轉捩點</h2>
                                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                    曾經，我也在主流價值的追逐中迷失。雖然擁有了令人稱羨的工作與生活，內心卻始終感到一塊空缺。
                                </p>
                                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                    直到生命的巨浪襲來，我才驚覺，原來我一直活在別人的期待裡，卻忘了聆聽自己靈魂的聲音。
                                </p>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    於是，我開始了向內探索的旅程。從靈魂藍圖的解讀，到大地光語的療癒，我一步步拾回失落的自己，也看見了每個人靈魂中本自具足的光芒。
                                </p>
                            </div>
                            <div className="w-full md:w-1/2 relative">
                                <div className="absolute top-0 left-0 w-20 h-20 bg-[#DD7E7C]/20 rounded-full blur-xl"></div>
                                <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#FEF4EA] rounded-full blur-xl"></div>
                                <img
                                    src="/images/yingtong/about-profile.webp"
                                    alt="Yingtong Story"
                                    className="relative z-10 w-full rounded-[0_100px_0_100px] shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Brand Essence (Mission, Vision, Values) */}
                <section className="py-24 bg-[#FEF4EA]">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold">品牌核心理念</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { icon: target => <Target className="w-10 h-10 text-[#DD7E7C]" />, title: '使命 Mission', desc: '協助一萬個靈魂喚醒內在原力，活出真實豐盛的自己。' },
                                { icon: heart => <Heart className="w-10 h-10 text-[#DD7E7C]" />, title: '願景 Vision', desc: '打造一個充滿愛與覺知的共創社群，讓每個人都能成為自己的光。' },
                                { icon: sparkles => <Sparkles className="w-10 h-10 text-[#DD7E7C]" />, title: '價值 Value', desc: '真誠、落地、共好。我們相信靈性不只是飄渺的概念，而是實實在在的生活方式。' }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition-transform">
                                    <div className="mb-6 flex justify-center">{item.icon()}</div>
                                    <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                    <p className="text-slate-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. Progress Bars / Skills (Optional representation of "Growth") */}
                <section className="py-24">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <h2 className="text-3xl font-bold text-center mb-12">成長軌跡</h2>
                        <div className="space-y-8">
                            {[
                                { label: '靈魂覺醒', pct: '95%' },
                                { label: '落地實踐', pct: '90%' },
                                { label: '社群共創', pct: '85%' },
                                { label: '幸福指數', pct: '99%' }
                            ].map((skill, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between mb-2 font-bold">
                                        <span>{skill.label}</span>
                                        <span>{skill.pct}</span>
                                    </div>
                                    <div className="h-4 bg-[#FEF4EA] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: skill.pct }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            className="h-full bg-[#DD7E7C] rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </YingtongLayout>
    );
};

export default YingtongAbout;
