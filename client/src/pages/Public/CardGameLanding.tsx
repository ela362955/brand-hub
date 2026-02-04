import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Moon, Sun, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

const CardGameLanding = () => {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 overflow-hidden bg-[#FDFBF7]">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-medium">
                                靈魂實踐桌遊
                            </span>
                            <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 leading-tight">
                                《聆心之聲》<br />
                                聽見<span className="text-rose-500">愛</span>的聲音
                            </h1>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                這不是一般的桌遊，而是一把開啟與孩子、伴侶真心話的鑰匙。
                                讓那些平常說不出口的感受，有了溫柔的出口。
                            </p>
                            <div className="flex gap-4 pt-4">
                                <Button size="lg" className="rounded-full px-8 bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-200">
                                    購買這套圖卡
                                </Button>
                                <Button variant="outline" size="lg" className="rounded-full px-8">
                                    觀看使用教學
                                </Button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="aspect-[4/3] bg-white rounded-3xl shadow-xl flex items-center justify-center p-12 border border-slate-100 rotate-3 hover:rotate-0 transition-transform duration-500">
                                {/* Placeholder for Product Image */}
                                <div className="text-center space-y-4">
                                    <div className="w-32 h-48 bg-rose-100 rounded-lg mx-auto shadow-inner flex items-center justify-center text-rose-300 transform -rotate-6">
                                        [原靈卡]
                                    </div>
                                    <p className="text-slate-400 font-serif">Product Image Placement</p>
                                </div>
                            </div>
                            {/* Floating Elements */}
                            <GlassCard className="absolute top-10 -left-6 p-4 animate-float delay-100">
                                <Heart className="w-6 h-6 text-rose-500" />
                            </GlassCard>
                            <GlassCard className="absolute -bottom-6 right-10 p-4 animate-float delay-300">
                                <MessageCircle className="w-6 h-6 text-violet-500" />
                            </GlassCard>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Pain Points */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-serif font-bold text-slate-800 mb-16">
                        妳是否也常遇到這樣的時刻？
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: <Moon className="w-8 h-8 text-slate-400" />, text: "孩子情緒來時大哭大鬧，問原因也說不清楚？" },
                            { icon: <MessageCircle className="w-8 h-8 text-slate-400" />, text: "想關心另一半，開口卻變成了碎碎念或爭執？" },
                            { icon: <Users className="w-8 h-8 text-slate-400" />, text: "或是，連妳自己都忽略了內心真正的聲音？" }
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-slate-50 hover:bg-rose-50 transition-colors group">
                                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                <p className="text-slate-700 font-medium leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Features */}
            <section className="py-24 bg-[#FDFBF7]">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-serif font-bold text-slate-800">
                                給彼此一個「好好說話」的機會
                            </h2>
                            <p className="text-slate-600">
                                《聆心之聲》是一套將抽象情緒「可視化」的工具。透過抽牌，將那一團混亂的感受，變成一張可以被看懂的圖片。
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: "20 張原靈卡", desc: "找出我是誰？看見孩子的天賦與特質。" },
                                    { title: "20 張星辰訊號卡", desc: "情緒翻譯機，說出現在「心怎麼了」。" },
                                    { title: "22 張實踐任務卡", desc: "具體行動指引，接下來我們可以一起做什麼？" }
                                ].map((feat, idx) => (
                                    <div key={idx} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                                        <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                                        <div>
                                            <h3 className="font-bold text-slate-800">{feat.title}</h3>
                                            <p className="text-slate-500 text-sm mt-1">{feat.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-8">
                                <div className="aspect-[3/4] bg-white rounded-2xl shadow-lg border border-slate-100 p-4">
                                    {/* Card Preview 1 */}
                                    <div className="w-full h-full bg-violet-50 rounded-lg"></div>
                                </div>
                                <div className="aspect-[3/4] bg-white rounded-2xl shadow-lg border border-slate-100 p-4">
                                    {/* Card Preview 2 */}
                                    <div className="w-full h-full bg-rose-50 rounded-lg"></div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="aspect-[3/4] bg-white rounded-2xl shadow-lg border border-slate-100 p-4">
                                    {/* Card Preview 3 */}
                                    <div className="w-full h-full bg-amber-50 rounded-lg"></div>
                                </div>
                                <div className="aspect-[3/4] bg-white rounded-2xl shadow-lg border border-slate-100 p-4">
                                    {/* Card Preview 4 */}
                                    <div className="w-full h-full bg-sky-50 rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-rose-50">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h2 className="text-3xl font-serif font-bold text-slate-800 mb-12">使用者感動推薦</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <GlassCard className="p-8 text-left bg-white/60">
                            <p className="text-slate-600 mb-6 leading-relaxed">"以前孩子哭鬧我只會生氣，現在我會拿牌卡出來，問他：『能不能選一張代表你現在的感覺？』通常卡片一拿出來，他的情緒就先緩一半了。"</p>
                            <div className="font-bold text-slate-800">— 佩璇 (全職媽媽)</div>
                        </GlassCard>
                        <GlassCard className="p-8 text-left bg-white/60">
                            <p className="text-slate-600 mb-6 leading-relaxed">"跟老公冷戰三天，我們誰都不想先開口。後來我把一張『我想被理解』的牌卡放在桌上，他看到後沈默了一下，主動過來抱了我。謝謝這套卡牌。"</p>
                            <div className="font-bold text-slate-800">— 宜君 (人妻)</div>
                        </GlassCard>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">
                        讓愛流動，就從一張卡牌開始
                    </h2>
                    <p className="text-slate-500 mb-10">
                        適合親子共讀、伴侶對話、自我覺察的三合一實踐圖卡。
                    </p>
                    <Button size="lg" className="rounded-full px-12 py-8 text-xl bg-slate-900 text-white hover:bg-slate-800 shadow-2xl">
                        立即訂購《聆心之聲》- NT$1,580
                    </Button>
                </div>
            </section>
        </Layout>
    );
};

export default CardGameLanding;
