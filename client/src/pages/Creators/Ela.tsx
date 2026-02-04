import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import { ArrowRight, Sparkles, Heart, Star, ChevronDown, Quote, Check, Mail, Instagram, Facebook } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import Quiz from '@/components/Quiz';

const CreatorEla = () => {
    const [showQuiz, setShowQuiz] = useState(false);
    const [, setLocation] = useLocation();

    const handleQuizComplete = (result: any) => {
        setShowQuiz(false);
        localStorage.setItem('soul_quiz_result', JSON.stringify(result));
        setLocation(`/result?role=${result.id}`);
    };

    return (
        <Layout className="bg-[url('/images/hero-bg.jpg')] bg-cover bg-fixed bg-center py-20">
            {/* Boxed Container simulating WordPress Layout */}
            <div className="max-w-[1000px] mx-auto bg-white rounded-[30px] shadow-2xl overflow-hidden font-sans text-slate-800">

                {/* Hero Section: Cream BG #FFF9F5, Deep Red Text #590D22 */}
                <div className="bg-[#FFF9F5] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden min-h-[600px]">

                    {/* Brand Logo - Top Left */}
                    <img
                        src="/images/logo.png"
                        alt="Brand Logo"
                        className="absolute top-8 left-8 w-12 md:w-16 opacity-90 drop-shadow-sm"
                    />

                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

                    {/* Left: Text Content */}
                    <div className="relative z-10 flex-1 text-left pt-10 md:pt-0">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight" style={{ color: '#590D22' }}>
                                當靈魂被聽見，<br />
                                <span className="block mt-2">世界也開始回應</span>
                            </h1>

                            <p className="text-lg text-slate-600 mb-8 font-light italic">
                                When the soul is heard, the world begins to respond.
                            </p>

                            <button
                                onClick={() => setShowQuiz(true)}
                                className="group px-8 py-3 text-white rounded-full font-medium shadow-lg hover:shadow-xl flex items-center gap-2 transition-all"
                                style={{ backgroundColor: '#590D22' }}
                            >
                                瞭解更多
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    </div>

                    {/* Right: Image with Organic Shape (Elementor Radius: 150 60 180 0) */}
                    <div className="relative z-10 flex-1 flex justify-center items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative w-[300px] h-[340px] md:w-[350px] md:h-[400px]"
                        >
                            {/* Organic Shape Container */}
                            <div
                                className="w-full h-full bg-slate-200 overflow-hidden shadow-2xl relative"
                                style={{
                                    borderRadius: "150px 60px 180px 0px",
                                    boxShadow: "20px 20px 60px rgba(0,0,0,0.1)"
                                }}
                            >
                                {/* Placeholder for Ela's Portrait */}
                                <div className="absolute inset-0 bg-slate-300 flex items-center justify-center text-slate-500 font-medium text-lg text-center p-4">
                                    [ 映彤形象照 ]<br />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* About Us Section */}
                <section className="px-8 py-16 md:px-20 bg-white text-center">
                    <span className="text-[#DD7E7C] font-serif text-lg tracking-wider opacity-60">About Us</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#590D22] mt-2 mb-8">
                        原始靈 × 幸福小女人 × 親子探索
                    </h2>

                    <div className="max-w-2xl mx-auto space-y-6 text-slate-600 leading-loose text-lg">
                        <p>👋 我是映彤～</p>
                        <p>
                            陪你在靈魂、事業與家庭間找到<br />
                            <strong className="text-[#590D22]">「愛與豐盛的平衡點」</strong>
                        </p>
                        <p>
                            從<strong className="text-slate-800">靈魂屬性測驗</strong>開始，<br />
                            讓你看見靈魂的藍圖
                        </p>
                        <p>
                            再透過<strong className="text-slate-800">大地光語、孠杺豫能量飾品</strong>、<br />
                            <strong className="text-slate-800">《聆心之聲》牌卡桌遊</strong>，穩定身心頻率
                        </p>
                        <p>
                            最後在<strong className="text-slate-800">「原始靈・內在探索」</strong>中，<br />
                            找回幸福小女人 ，讓愛回到日常。
                        </p>

                        <div className="pt-8">
                            <button
                                onClick={() => setShowQuiz(true)}
                                className="px-8 py-3 text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all mx-auto block"
                                style={{ backgroundColor: '#DD7E7C' }}
                            >
                                立即開始靈魂屬性測驗
                                <span className="block text-xs font-normal opacity-90 mt-1">（NT$600｜5分鐘）</span>
                            </button>
                            <p className="mt-4 text-sm text-slate-500">
                                ■ 連續 7 天聆聽 1-3 分鐘影片：<br />
                                大地光語・我的靈魂轉化之路
                            </p>
                        </div>

                        {/* Stats Counters */}
                        <div className="grid grid-cols-3 gap-4 pt-10 border-t border-slate-100 mt-10">
                            <div>
                                <div className="text-3xl font-serif text-[#DD7E7C]">100+</div>
                                <div className="text-xs text-slate-400 mt-1">一對一諮詢</div>
                            </div>
                            <div>
                                <div className="text-3xl font-serif text-[#590D22]">36+</div>
                                <div className="text-xs text-slate-400 mt-1">靈魂講座</div>
                            </div>
                            <div>
                                <div className="text-3xl font-serif text-[#DD7E7C]">15+</div>
                                <div className="text-xs text-slate-400 mt-1">家庭陪談</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Services Section - Cream BG */}
                <section className="px-8 py-20 bg-[#FFD1C1]/20">
                    <div className="text-center mb-16">
                        <span className="text-[#DD7E7C] font-serif text-lg tracking-wider opacity-60">Our Services</span>
                        <h2 className="text-3xl font-bold text-[#590D22] mt-2 relative inline-block">
                            《我們如何陪你轉變》
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Service 1 */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-md transition-all text-center group">
                            <div className="w-16 h-16 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Sparkles className="text-[#590D22] w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-[#590D22] mb-2">靈魂屬性測驗</h3>
                            <div className="text-sm font-bold text-slate-400 mb-4 tracking-widest">看見本質</div>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                透過 20 種靈魂角色<br />
                                與九維度圖譜<br />
                                幫助你看見<br />
                                <strong>靈魂現狀與能量阻塞</strong><br />
                                找到適合的行動方向
                            </p>
                        </div>

                        {/* Service 2 */}
                        <div className="bg-[#DD7E7C] p-10 rounded-[40px] rounded-tl-[10px] shadow-sm hover:shadow-md transition-all text-center text-white group relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                    <Star className="text-white w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">體驗靈魂覺察</h3>
                                <div className="text-sm font-bold text-white/70 mb-4 tracking-widest">大地光語 × 孠杺豫</div>
                                <p className="leading-relaxed text-sm opacity-90">
                                    校準頻率 × 落地豐盛<br />
                                    以光語頻率與能量飾品共振<br />
                                    協助釋放壓力、轉化能量<br />
                                    讓靈魂願望能被承載與顯化
                                </p>
                                <button className="mt-6 text-sm underline decoration-white/50 hover:decoration-white transition-all">
                                    與宇宙共振的邀請 →
                                </button>
                            </div>
                        </div>

                        {/* Service 3 */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-md transition-all text-center group">
                            <div className="w-16 h-16 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Heart className="text-[#590D22] w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-[#590D22] mb-2">聆心之聲桌遊</h3>
                            <div className="text-sm font-bold text-slate-400 mb-4 tracking-widest">延伸愛的循環</div>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                以桌遊、卡牌與故事<br />
                                引導孩子與家人學會<br />
                                <strong>情緒表達</strong>與<strong>自我肯定</strong><br />
                                讓愛在家庭中持續流動
                            </p>
                            <button className="mt-6 text-sm text-[#DD7E7C] font-bold hover:opacity-80 transition-all">
                                愛的能量不斷延續 →
                            </button>
                        </div>

                        {/* Service 4 */}
                        <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-md transition-all text-center group">
                            <div className="w-16 h-16 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <div className="w-8 h-8 rounded-full border-2 border-[#590D22] flex items-center justify-center">
                                    <div className="w-1 h-4 bg-[#590D22]" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-[#590D22] mb-2">原始靈探索</h3>
                            <div className="text-sm font-bold text-slate-400 mb-4 tracking-widest">深入覺醒</div>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                以一對一的深度引導<br />
                                整合<strong>靈魂角色</strong>、<br />
                                <strong>核心天賦</strong>與<strong>生命任務</strong><br />
                                幫助你理解<br />
                                靈魂藍圖與行動節奏
                            </p>
                            <button className="mt-6 text-sm text-[#DD7E7C] font-bold hover:opacity-80 transition-all">
                                讓方向更清晰 →
                            </button>
                        </div>
                    </div>
                </section>

                {/* GROW Section */}
                <section className="px-8 py-20 bg-white flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 pl-4 md:pl-12">
                        <span className="text-[#DD7E7C] font-serif text-lg tracking-wider opacity-60">GROW</span>
                        <h2 className="text-3xl font-bold text-[#590D22] mt-2 mb-6">
                            靈魂的成長<br />也是一種專業
                        </h2>
                        <p className="text-slate-600 leading-relaxed mb-8">
                            從測驗、探索、能量、到家庭共學，<br />
                            每一段旅程<br />
                            都承載著真實的故事與陪伴
                        </p>

                        <div className="space-y-6 max-w-sm">
                            {/* Progress Bar 1 */}
                            <div>
                                <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                                    <span>覺察經驗</span>
                                    <span>85%</span>
                                </div>
                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '85%' }}
                                        transition={{ duration: 1 }}
                                        className="h-full bg-[#FAEDCD]"
                                    />
                                </div>
                            </div>

                            {/* Progress Bar 2 */}
                            <div>
                                <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                                    <span>靜心穩定</span>
                                    <span>95%</span>
                                </div>
                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '95%' }}
                                        transition={{ duration: 1 }}
                                        className="h-full bg-[#DD7E7C]"
                                    />
                                </div>
                            </div>

                            {/* Progress Bar 3 */}
                            <div>
                                <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                                    <span>服務滿意</span>
                                    <span>90%</span>
                                </div>
                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '90%' }}
                                        transition={{ duration: 1 }}
                                        className="h-full bg-[#590D22]"
                                    />
                                </div>
                            </div>
                        </div>

                        <button className="mt-8 px-6 py-3 border border-[#590D22] text-[#590D22] rounded-full hover:bg-[#590D22] hover:text-white transition-all text-sm font-bold">
                            了解更多映彤的陪伴
                        </button>
                    </div>

                    <div className="flex-1 relative h-[500px] w-full">
                        {/* Placeholder for "Wand Image" */}
                        <div className="absolute top-10 right-10 w-64 h-80 bg-slate-200 rounded-[50px] shadow-lg flex items-center justify-center text-slate-400">
                            [Image]
                        </div>
                        {/* Decorative Pattern */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FAEDCD]/50 rounded-full blur-2xl" />
                    </div>
                </section>

                {/* Pricing Section */}
                <section className="px-8 py-20 bg-[#FFF9F5]">
                    <div className="text-center mb-16">
                        <span className="text-[#DD7E7C] font-serif text-lg tracking-wider opacity-60">Our Pricing</span>
                        <h2 className="text-3xl font-bold text-[#590D22] mt-2">三大主軸服務</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

                        {/* Plan 1 */}
                        <div className="bg-white rounded-[40px] p-8 text-center shadow-sm hover:shadow-xl transition-all border-t-8 border-[#FAEDCD] group">
                            <h3 className="text-xl font-bold text-[#590D22] mb-2">靈魂屬性測驗</h3>
                            <div className="text-sm text-slate-500 mb-6">靈魂藍圖入門</div>

                            <div className="text-[#590D22] font-serif mb-6">
                                <span className="text-2xl">NT$</span>
                                <span className="text-5xl font-bold mx-1">600</span>
                                <span className="text-lg">/次</span>
                            </div>

                            <ul className="text-left space-y-4 mb-8 text-sm text-slate-600">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>15 分鐘 (20 角色 × 9 維度)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>靈魂角色摘要 + 提醒</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>大地光語頻率冥想練習</span>
                                </li>
                            </ul>

                            <button
                                onClick={() => setShowQuiz(true)}
                                className="w-full py-3 rounded-full border border-[#DD7E7C] text-[#DD7E7C] font-bold hover:bg-[#DD7E7C] hover:text-white transition-all"
                            >
                                立即測驗
                            </button>
                        </div>

                        {/* Plan 2 - Featured */}
                        <div className="bg-[#DD7E7C] rounded-[40px] p-8 text-center shadow-lg hover:shadow-2xl transition-all border-t-8 border-[#590D22] text-white transform md:-translate-y-4">
                            <h3 className="text-xl font-bold mb-2">靈魂調整陪跑</h3>
                            <div className="text-sm text-white/80 mb-6">幸福小女人計劃</div>

                            <div className="font-serif mb-6">
                                <span className="text-2xl">NT$</span>
                                <span className="text-5xl font-bold mx-1">8,888</span>
                                <span className="text-lg">/月</span>
                            </div>

                            <ul className="text-left space-y-4 mb-8 text-sm text-white/90">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-white shrink-0" />
                                    <span>原始靈深層解讀（45分鐘）</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-white shrink-0" />
                                    <span>21 天幸福習慣追蹤</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-white shrink-0" />
                                    <span>大地光語頻率冥想練習</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-white shrink-0" />
                                    <span>1顆孠杺豫能量飾品校準</span>
                                </li>
                            </ul>

                            <button className="w-full py-3 rounded-full bg-white text-[#590D22] font-bold hover:bg-[#FAEDCD] transition-all">
                                申請陪跑
                            </button>
                        </div>

                        {/* Plan 3 */}
                        <div className="bg-white rounded-[40px] p-8 text-center shadow-sm hover:shadow-xl transition-all border-t-8 border-[#FAEDCD] group">
                            <h3 className="text-xl font-bold text-[#590D22] mb-2">聆心之聲套組</h3>
                            <div className="text-sm text-slate-500 mb-6">親子桌遊共學</div>

                            <div className="text-[#590D22] font-serif mb-6">
                                <span className="text-2xl">NT$</span>
                                <span className="text-5xl font-bold mx-1">6,800</span>
                                <span className="text-lg">/月</span>
                            </div>

                            <ul className="text-left space-y-4 mb-8 text-sm text-slate-600">
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>《聆心之聲》靈魂實踐桌遊</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>家庭引導手冊 + 線上體驗</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>電子檔使用說明書</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#DD7E7C] shrink-0" />
                                    <span>專屬GPT 助理</span>
                                </li>
                            </ul>

                            <button className="w-full py-3 rounded-full border border-[#DD7E7C] text-[#DD7E7C] font-bold hover:bg-[#DD7E7C] hover:text-white transition-all">
                                了解親子版
                            </button>
                        </div>

                    </div>
                </section>

                {/* Newsletter Section */}
                <section className="px-8 py-20 bg-white text-center">
                    <span className="text-[#DD7E7C] font-serif text-lg tracking-wider opacity-60">Our Newsletters</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#590D22] mt-2 mb-8">
                        當靈魂被聽見，幸福也會回信。
                    </h2>
                    <p className="text-slate-600 mb-10 text-lg">
                        每週一封來自映彤的信，分享靈魂覺察、生活能量與愛的實踐。
                    </p>

                    <div className="max-w-md mx-auto relative mb-12">
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="w-full pl-6 pr-32 py-4 rounded-full bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#DD7E7C]"
                        />
                        <button className="absolute right-2 top-2 bottom-2 px-6 bg-[#DD7E7C] text-white rounded-full font-bold hover:bg-[#590D22] transition-colors">
                            訂閱靈魂信件 ✨
                        </button>
                    </div>

                    <p className="text-slate-500 italic mb-10 max-w-lg mx-auto leading-relaxed">
                        陪妳走過關係、事業與靈魂的路，<br />
                        找回「我值得幸福」的信念。<br />
                        一起踏上靈魂與愛的覺醒旅程。
                    </p>

                    <div className="flex justify-center gap-6 text-[#590D22]">
                        <Instagram className="w-6 h-6 hover:scale-110 transition-transform cursor-pointer" />
                        <Facebook className="w-6 h-6 hover:scale-110 transition-transform cursor-pointer" />
                        {/* Threads Icon placeholder if not in lucide, using generic Mail for now or custom SVG */}
                        <div className="w-6 h-6 bg-[#590D22] text-white rounded-full flex items-center justify-center text-xs font-serif cursor-pointer hover:scale-110 transition-transform">T</div>
                    </div>
                </section>

                {/* Mini Footer within Box (Optional per design, but sticking to content) */}
                <div className="bg-[#FFF9F5] p-10 text-center border-t border-[#FCD5CE]">
                    <h3 className="text-[#590D22] font-bold mb-4">預約靈魂時光 💫</h3>
                    <div className="flex flex-col md:flex-row justify-center gap-8 text-sm text-slate-500 mb-8">
                        <div>
                            <h4 className="font-bold text-slate-700 mb-2">Work Hours</h4>
                            <p>10AM - 5 PM, Mon - Sat</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-700 mb-2">Quick Link</h4>
                            <p>服務・退費條款</p>
                        </div>
                    </div>

                    <div className="text-xs text-slate-400">
                        © 2025 L2.Mirror Crown × SoulFieldHub<br />
                        Made with love & light by 映彤 ♡<br />
                        💌｜hi@mirror-crown.com
                    </div>
                </div>

            </div>

            {/* Quiz Modal */}
            <AnimatePresence>
                {showQuiz && (
                    <Quiz
                        onComplete={handleQuizComplete}
                        onClose={() => setShowQuiz(false)}
                    />
                )}
            </AnimatePresence>
        </Layout>
    );
};

export default CreatorEla;
