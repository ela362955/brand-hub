import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { ArrowRight, Sparkles, Users, Globe, BookOpen, Fingerprint, Zap, Layers, Compass, Heart, Anchor, Radio, Star, Quote } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import Quiz from '@/components/Quiz';
import { useLanguage } from '@/contexts/LanguageContext';
import ImmersiveHero from '@/components/ImmersiveHero';

const Home = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const handleQuizComplete = (result: any) => {
    setShowQuiz(false);
    localStorage.setItem('soul_quiz_result', JSON.stringify(result));
    setLocation(`/result?role=${result.id}`);
  };

  return (
    <Layout>
      {/* 1. Immersive Ethereal Hero Section (Light & Holy) */}
      <ImmersiveHero onStartQuiz={() => setShowQuiz(true)} />

      {/* 2. Philosophy / Vision - "The Awakening" */}
      <section className="py-32 relative bg-[#fdfbf7] text-stone-900 overflow-hidden">
        {/* Background Gradients - Divine Warmth */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-100/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-50/40 rounded-full blur-[100px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            {/* Editorial Typographic Layout */}
            <div className="w-full lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-[1px] w-12 bg-amber-700"></div>
                  <h2 className="text-sm font-bold text-amber-800 tracking-[0.3em] uppercase">Our Philosophy</h2>
                </div>

                <h3 className="text-5xl md:text-6xl font-serif font-bold mb-10 leading-tight text-stone-800">
                  在數據氾濫的時代<br />
                  找回 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-yellow-600 italic">靈魂的原廠設定</span>
                </h3>

                <p className="text-xl text-stone-600 mb-8 leading-relaxed font-light">
                  <span className="text-stone-900 font-medium">這不是算命，這是導航。</span><br />
                  我們相信，靈性不該是逃避現實的迷幻藥，而是讓你活得更清醒的科學。
                  <br /><br />
                  靈域共創局致力於將「抽象的能量」轉化為「具體的數據」，
                  透過科技的鏡像，讓你看見那個原本就具足的自己。
                </p>

                <div className="flex gap-12 mt-16 border-t border-amber-200/50 pt-12">
                  <div>
                    <div className="text-5xl font-mono font-bold text-stone-800 mb-2">50<span className="text-amber-600">+</span></div>
                    <div className="text-sm text-stone-500 tracking-wider uppercase">Global Data Points</div>
                  </div>
                  <div>
                    <div className="text-5xl font-mono font-bold text-stone-800 mb-2">10M<span className="text-amber-600">+</span></div>
                    <div className="text-sm text-stone-500 tracking-wider uppercase">Soul Connections</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Visual Abstract Art - Warm Glass */}
            <div className="w-full lg:w-1/2">
              <div className="relative">
                {/* Static gradient blob */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-200/20 to-transparent rounded-full blur-3xl" />
                <div className="grid grid-cols-2 gap-6 relative z-10">
                  <GlassCard className="p-8 h-80 flex flex-col justify-between hover:bg-amber-50/50 transition-all duration-500 group bg-white/60 border-amber-100/50 shadow-sm">
                    <Fingerprint className="w-12 h-12 text-amber-700 group-hover:scale-110 transition-transform duration-500" />
                    <div>
                      <h4 className="text-2xl font-serif font-bold text-stone-800 mb-3">獨特識別</h4>
                      <p className="text-sm text-stone-600 transform group-hover:-translate-y-1 transition-transform">每個人都有獨一無二的靈魂指紋與能量印記。</p>
                    </div>
                  </GlassCard>
                  <GlassCard className="p-8 h-80 flex flex-col justify-between hover:bg-amber-50/50 transition-all duration-500 mt-12 group bg-white/60 border-amber-100/50 shadow-sm">
                    <Zap className="w-12 h-12 text-amber-600 group-hover:scale-110 transition-transform duration-500" />
                    <div>
                      <h4 className="text-2xl font-serif font-bold text-stone-800 mb-3">能量校準</h4>
                      <p className="text-sm text-stone-600 transform group-hover:-translate-y-1 transition-transform">即時偵測您的能量狀態，接通宇宙的顯化源頭。</p>
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Ecosystem - Earthy & Grounded */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-sm font-bold text-amber-700 tracking-[0.3em] mb-6 uppercase">The Ecosystem</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-8">
              全方位的生命支持矩陣
            </h3>
            <p className="text-xl text-stone-500 font-light">
              從個人覺察、日常修練到關係和諧，<br />
              我們為您建構一套完整的<span className="text-stone-800 border-b border-amber-300">靈魂價值堆疊系統</span>。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Compass className="w-8 h-8" />,
                title: "光之啟程系統",
                subtitle: "個人導航矩陣",
                features: ["靈魂定位報告", "30天財富能量", "如意塔實體"],
                desc: "當您迷惘時，這是一套結合「數據解讀」與「能量灌注」的個人導航儀。",
                link: "/business",
                color: "amber",
                bg: "bg-[#fff8f0]" // Very light warm orange
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "聆心之聲系統",
                subtitle: "關係轉譯科技",
                features: ["潛意識投射桌遊", "內在小孩冥想", "親子對話劇本"],
                desc: "一套能將「無法言說的情緒」翻譯成「具體對話」的關係修復科技。",
                link: "/business",
                color: "stone",
                bg: "bg-[#f5f5f4]" // Warm grey/Stone
              },
              {
                icon: <Radio className="w-8 h-8" />,
                title: "頻率校準中樞",
                subtitle: "SOS 能量急救",
                features: ["24H 空間調頻", "情緒急救校準", "腦波釋放"],
                desc: "如同隨身的能量行動電源。在您能量耗竭時，提供即時的補給。",
                link: "/business",
                color: "orange",
                bg: "bg-[#fffaf0]" // Floral white/Warm
              },
              {
                icon: <Layers className="w-8 h-8" />,
                title: "組織共創矩陣",
                subtitle: "企業靈魂顧問",
                features: ["團隊能量分析", "人才適性測評", "效能優化"],
                desc: "協助企業主看見組織的能量流動，啟動團隊的高頻共創效應。",
                link: "/business",
                color: "yellow",
                bg: "bg-[#fdfde7]" // Verified warm yellow
              }
            ].map((item, i) => (
              <GlassCard
                key={i}
                className="p-8 group cursor-pointer border-stone-100 bg-[#fafaf9] hover:bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col relative overflow-hidden"
              >
                {/* Hover Glow - Warm tones only */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 ${item.bg} rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`} />

                <div className={`w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-${item.color}-600 mb-8 group-hover:scale-110 transition-transform duration-300 border border-stone-100`}>
                  {item.icon}
                </div>

                <h4 className="text-xl font-bold text-stone-800 mb-2">{item.title}</h4>
                <div className={`text-xs text-${item.color}-700 font-bold uppercase tracking-wider mb-6 opacity-80`}>{item.subtitle}</div>

                {/* Feature Stack Pills - Warm tones */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {item.features.map((feature, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-1 rounded bg-[#fffdf5] text-stone-600 font-medium border border-stone-200">
                      {feature}
                    </span>
                  ))}
                </div>

                <p className="text-stone-500 text-sm leading-relaxed mb-8 mt-auto group-hover:text-stone-700 transition-colors">
                  {item.desc}
                </p>

                <div className="pt-6 border-t border-stone-100">
                  <Link href={item.link}>
                    <span className={`flex items-center text-${item.color}-700 font-bold text-sm group-hover:gap-2 transition-all`}>
                      探索系統 <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 Meet the Masters - Warm & Premium */}
      <section className="py-32 bg-[#fffcf5] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-bold text-amber-700 tracking-[0.3em] mb-6 uppercase">Masterclass</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">
                跟隨頂尖導師<br />開啟生命智慧
              </h3>
            </div>
            <Link href="/lecturers">
              <button className="hidden md:flex items-center gap-2 px-8 py-3 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-amber-700 transition-all shadow-lg">
                認識所有導師 <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: '映彤', title: '靈魂覺醒導師', tag: 'Soul Blueprint', bg: 'bg-[#FFB347]' }, // Warm Orange
              { name: '崴哥', title: '語斷師', tag: 'Feng Shui', bg: 'bg-[#C19A6B]' }, // Earthy Brown
              { name: '白高', title: '企業整合導師', tag: 'Leadership', bg: 'bg-[#A89F91]' }, // Warm Grey
              { name: '韋暄', title: '頻率校準導師', tag: 'Energy Healing', bg: 'bg-[#FFD700]' }, // Gold
            ].map((lecturer, i) => (
              <Link key={i} href="/lecturers">
                <div className="group cursor-pointer relative h-[400px] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                  {/* Warm Overlay */}
                  <div className={`absolute inset-0 ${lecturer.bg} opacity-30 group-hover:opacity-40 transition-opacity mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2c241b] via-transparent to-transparent z-10" />

                  {/* Placeholder Avatar */}
                  <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <span className="font-serif text-9xl font-bold text-stone-900/10 italic">{lecturer.name[0]}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col justify-end h-full">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="inline-block px-3 py-1 rounded bg-[#fffdf5]/20 backdrop-blur-md border border-[#fffdf5]/30 text-[#fffdf5] text-[10px] font-bold tracking-widest uppercase mb-3">
                        {lecturer.tag}
                      </span>
                      <h4 className="text-3xl font-serif font-bold text-[#fffdf5] mb-1">{lecturer.name}</h4>
                      <p className="text-[#fffdf5]/80 text-sm font-medium tracking-wide uppercase">{lecturer.title}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Impact Stories - Elegant Testimonials */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-sm font-bold text-amber-600 tracking-[0.3em] mb-6 uppercase">Impact Stories</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">
                生命轉化見證
              </h3>
            </div>
            <Link href="/trends">
              <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full border border-stone-200 text-sm hover:bg-[#fffdf5] transition-all text-stone-600 hover:shadow-md">
                查看更多故事 <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "以前我總覺得自己格格不入，直到透過原始靈探索看見我的靈魂圖騰，才發現原來我的『敏感』是最大的天賦。",
                author: "Sarah Lin",
                role: "外商設計總監",
                bg: "bg-[#fff8f0]" // Very light warm orange
              },
              {
                quote: "透過合盤分析，我和創業夥伴終於理解了彼此的溝通盲點，這比任何商業課程都有效。",
                author: "David Chang",
                role: "科技新創 CEO",
                bg: "bg-[#fafaf9]" // Warm Stone
              },
              {
                quote: "這不是迷信，這是一套精準的導航系統。它幫助我在 35 歲這年做出了最正確的轉職決定。",
                author: "Emily Wu",
                role: "資深人資經理",
                bg: "bg-[#fffdf5]" // Cream
              }
            ].map((story, i) => (
              <GlassCard key={i} className={`p-10 rounded-3xl ${story.bg} border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-2`}>
                <Quote className="w-10 h-10 text-amber-200 mb-6" />
                <p className="text-lg text-stone-700 leading-relaxed mb-8 italic font-light">
                  "{story.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-serif font-bold text-stone-800 shadow-sm border border-stone-100">
                    {story.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">{story.author}</div>
                    <div className="text-xs text-stone-500 uppercase tracking-wider">{story.role}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA - The Portal (Light) */}
      <section className="py-40 relative overflow-hidden flex items-center justify-center bg-white">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-10 text-slate-900 leading-tight">
              準備好探索您的<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-500">靈魂藍圖</span>了嗎？
            </h2>
            <p className="text-xl text-slate-500 mb-16 max-w-2xl mx-auto font-light">
              這是一個邀請。邀請您跨越表象，進入內在的深邃宇宙。<br />
              只需 3 分鐘，開啟您的自我覺察之旅。
            </p>

            <a
              href="https://l2-mirror-crown.kit.com/04fce1bc62"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-6 rounded-full bg-slate-900 text-white font-bold text-xl hover:scale-105 transition-all shadow-xl hover:shadow-2xl relative overflow-hidden group inline-block"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10">免費開始靈魂測驗</span>
            </a>
          </div>

          <div className="mt-24 pt-12 border-t border-slate-100 max-w-xl mx-auto opacity-70 hover:opacity-100 transition-opacity">
            <h3 className="text-xs font-bold text-amber-600 tracking-[0.2em] mb-4 uppercase">Join the Frequency</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email to join..."
                className="flex-grow px-6 py-3 rounded-full bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-300 transition-colors"
              />
              <button className="px-8 py-3 rounded-full bg-slate-900 hover:bg-amber-600 text-white font-bold transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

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

export default Home;
