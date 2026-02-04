import React from 'react';
import YingtongLayout from './YingtongLayout';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const YingtongPage = () => {
    return (
        <YingtongLayout>
            <div className="font-sans text-[#590D22] bg-white overflow-x-hidden">
                {/* 1. Hero Section */}
                <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col md:flex-row items-center">
                            {/* Left Content */}
                            <div className="w-full md:w-1/2 md:pr-12 text-center md:text-left z-20">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-wide">
                                        當靈魂被聽見，<br />
                                        世界也開始回應
                                    </h1>
                                    <p className="text-xl md:text-2xl text-[#590D22]/80 font-serif italic mb-8">
                                        When the soul is heard, the world begins to respond.
                                    </p>
                                    <Button className="bg-[#590D22] text-white hover:bg-[#7a122f] px-8 py-6 rounded-full text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                                        了解更多 <ArrowRight className="ml-2 w-5 h-5" />
                                    </Button>
                                </motion.div>
                            </div>

                            {/* Right Image */}
                            <div className="w-full md:w-1/2 mt-12 md:mt-0 relative">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 1 }}
                                    className="relative z-10"
                                >
                                    <img
                                        src="/images/yingtong/home-profile.webp"
                                        alt="Yingtong Profile"
                                        className="w-full md:w-[90%] ml-auto object-cover shadow-2xl"
                                        style={{ borderRadius: '150px 60px 180px 0' }}
                                    />
                                </motion.div>

                                {/* Decorations */}
                                <motion.img
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5, duration: 1 }}
                                    src="/images/yingtong/home-wand.webp"
                                    className="absolute -left-10 bottom-10 w-[40%] z-20"
                                />
                                <img
                                    src="/images/yingtong/pattern-3.png"
                                    className="absolute top-10 right-10 w-12 opacity-50 animate-pulse"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bottom Curve Divider */}
                    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[142px]">
                            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="#FEF4EA"></path>
                            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="#FEF4EA"></path>
                            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#FEF4EA"></path>
                        </svg>
                    </div>
                </section>

                {/* 2. About Section */}
                <section className="bg-[#FEF4EA] pt-20 pb-32 relative">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center gap-16">
                            {/* Left Image Group */}
                            <div className="w-full md:w-1/2 relative md:order-1 order-2">
                                <motion.div
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="relative z-10"
                                >
                                    <img
                                        src="/images/yingtong/home-profile2.webp"
                                        alt="About Yingtong"
                                        className="w-[90%] relative z-10 shadow-2xl"
                                        style={{ borderRadius: '100px 60px 120px 0' }}
                                    />
                                    {/* Infinity Loop Behind */}
                                    <img
                                        src="/images/yingtong/infinity-loop.png"
                                        className="absolute -top-20 -right-20 w-[80%] z-0 opacity-80 animate-spin-slow"
                                        style={{ animationDuration: '20s' }}
                                    />
                                </motion.div>
                            </div>

                            {/* Right Content */}
                            <div className="w-full md:w-1/2 md:order-2 order-1 text-center md:text-left">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="text-[#FEF4EA]/60 font-serif font-black text-6xl md:text-8xl md:-mb-12 relative z-0 select-none">
                                        About Us
                                    </h2>
                                    <h3 className="text-3xl font-bold text-[#590D22] relative z-10 mb-8">
                                        原始靈 × 幸福小女人 × 親子探索
                                    </h3>

                                    <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
                                        <p>
                                            👋 我是映彤～<br />
                                            陪你在靈魂、事業與家庭間找到<br />
                                            <strong>「愛與豐盛的平衡點」</strong>
                                        </p>
                                        <p>
                                            從<b>靈魂屬性測驗</b>開始，<br />
                                            讓你看見靈魂的藍圖
                                        </p>
                                        <p>
                                            再透過<strong>大地光語</strong>、<strong>孟婆豫能量飾品</strong>、<br />
                                            <strong>《聆心之聲》牌卡桌遊</strong>，穩定身心頻率
                                        </p>
                                        <p>
                                            最後在<strong>「原始靈・內在探索」</strong>中，<br />
                                            找回幸福小女人 ，讓愛回到日常。
                                        </p>
                                    </div>

                                    <div className="mt-12 p-6 bg-[#DD7E7C] rounded-lg text-white text-center shadow-lg transform rotate-1 hover:rotate-0 transition-all cursor-pointer">
                                        <p className="font-bold text-lg">
                                            ■ 連續 7 天聆聽 1-3 分鐘影片：<br />
                                            大地光語・我的靈魂轉化之路
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Stats Counters */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                            {[
                                { title: '一對一諮詢', count: '100+', color: '#DD7E7C', text: '#FFFFFF' },
                                { title: '靈魂講座', count: '36+', color: '#FEF4EA', text: '#590D22' },
                                { title: '家庭陪談', count: '15+', color: '#FEF4EA', text: '#590D22' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="p-8 rounded-[30px_60px_20px_0] shadow-xl text-center transform hover:-translate-y-2 transition-transform"
                                    style={{ backgroundColor: stat.color }}
                                >
                                    <div className="font-serif text-5xl font-bold mb-2" style={{ color: stat.text }}>
                                        {stat.count}
                                    </div>
                                    <div className="text-lg font-bold" style={{ color: stat.text }}>
                                        {stat.title}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. Service Section */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16 relative">
                            <h2 className="text-[#DD7E7C]/10 font-serif font-black text-6xl md:text-9xl absolute left-0 right-0 top-1/2 -translate-y-1/2 z-0">
                                Our Services
                            </h2>
                            <h3 className="text-4xl font-bold text-[#590D22] relative z-10">
                                《我們如何陪你轉變》
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: "💡",
                                    title: "靈魂屬性測驗\n看見本質",
                                    desc: "透過 20 種靈魂角色與九維度圖譜，幫助你看見靈魂現狀與能量阻塞，找到適合的行動方向",
                                    btn: "體驗靈魂覺察",
                                    bg: "white",
                                    border: false
                                },
                                {
                                    icon: "✒️",
                                    title: "大地光語 × 孟婆豫\n校準頻率 × 落地豐盛",
                                    desc: "以光語頻率與能量飾品共振，協助釋放壓力、轉化能量，讓靈魂願望能被承載與顯化",
                                    btn: "與宇宙共振的邀請",
                                    bg: "#FEF4EA",
                                    border: true
                                },
                                {
                                    icon: "👷‍♀️",
                                    title: "聆心之聲桌遊\n延伸愛的循環",
                                    desc: "以桌遊、卡牌與故事引導孩子與家人學會情緒表達與自我肯定，讓愛在家庭中持續流動",
                                    btn: "愛的能量不斷延續",
                                    bg: "white",
                                    border: false
                                }
                            ].map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -10 }}
                                    className={`p - 10 rounded - 3xl ${service.border ? 'border-4 border-[#DD7E7C]' : ''} shadow - lg flex flex - col items - center text - center`}
                                    style={{ backgroundColor: service.bg }}
                                >
                                    <div className="text-5xl mb-6">{service.icon}</div>
                                    <h4 className="text-xl font-bold mb-4 whitespace-pre-line leading-relaxed text-[#590D22]">
                                        {service.title}
                                    </h4>
                                    <p className="text-slate-600 mb-8 flex-grow">
                                        {service.desc}
                                    </p>
                                    <Button variant="outline" className="text-[#DD7E7C] border-[#DD7E7C] hover:bg-[#DD7E7C] hover:text-white rounded-full px-6">
                                        {service.btn} <ArrowRight className="ml-2 w-4 h-4" />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. Pricing Section */}
                <section className="bg-[#FEF4EA] py-24 relative overflow-hidden">
                    {/* Background Pattern */}
                    <img src="/images/yingtong/pattern-4.png" className="absolute top-0 right-0 w-[50%] opacity-10 pointer-events-none" />

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-[#906030]/10 font-serif font-black text-6xl md:text-8xl -mb-10">
                                Our Pricing
                            </h2>
                            <h3 className="text-4xl font-bold text-[#590D22]">
                                三大主軸服務
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Card 1 */}
                            <div className="bg-white rounded-[40px_80px_0_80px] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all">
                                <h4 className="text-2xl font-bold text-[#590D22] text-center mb-2">靈魂屬性測驗</h4>
                                <p className="text-center text-slate-500 mb-8">靈魂藍圖入門</p>
                                <div className="text-center mb-8">
                                    <span className="text-2xl font-serif font-bold text-[#590D22]">NT$</span>
                                    <span className="text-5xl font-serif font-bold text-[#590D22] mx-2">600</span>
                                    <span className="text-xl text-[#590D22]">/次</span>
                                </div>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">15 分鐘（20 角色 × 9 維度）</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">靈魂角色摘要 + 提醒</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">大地光語頻率冥想練習</span>
                                    </li>
                                </ul>
                                <Button className="w-full bg-[#590D22] text-white hover:bg-[#7a122f] rounded-full py-6">
                                    立即測驗
                                </Button>
                            </div>

                            {/* Card 2 - Highlighted */}
                            <div className="bg-[#DD7E7C] text-white rounded-[40px_80px_0_80px] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all transform scale-105 z-10 relative">
                                <h4 className="text-2xl font-bold text-white text-center mb-2">靈魂調整陪跑</h4>
                                <p className="text-center text-white/80 mb-8">幸福小女人計畫</p>
                                <div className="text-center mb-8">
                                    <span className="text-2xl font-serif font-bold">NT$</span>
                                    <span className="text-5xl font-serif font-bold mx-2">8,888</span>
                                    <span className="text-xl">/月</span>
                                </div>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-start gap-3">
                                        <Star className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">原始靈深層解讀（45分鐘）</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Star className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">21 天幸福習慣追蹤</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Star className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">1顆孟婆豫能量飾品校準</span>
                                    </li>
                                </ul>
                                <Button className="w-full bg-white text-[#590D22] hover:bg-slate-100 rounded-full py-6 font-bold">
                                    申請陪跑
                                </Button>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-white rounded-[40px_80px_0_80px] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all">
                                <h4 className="text-2xl font-bold text-[#590D22] text-center mb-2">聆心之聲套組</h4>
                                <p className="text-center text-slate-500 mb-8">親子桌遊共學</p>
                                <div className="text-center mb-8">
                                    <span className="text-2xl font-serif font-bold text-[#590D22]">NT$</span>
                                    <span className="text-5xl font-serif font-bold text-[#590D22] mx-2">6,800</span>
                                    {/* <span className="text-xl text-[#590D22">/套</span> */}
                                </div>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">《聆心之聲》靈魂實踐桌遊</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">家庭引導手冊 + 線上體驗</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-[#FDDF1C] flex-shrink-0" />
                                        <span className="text-sm">專屬GPT 助理</span>
                                    </li>
                                </ul>
                                <Button className="w-full bg-[#590D22] text-white hover:bg-[#7a122f] rounded-full py-6">
                                    了解親子版
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </YingtongLayout>
    );
};

export default YingtongPage;
