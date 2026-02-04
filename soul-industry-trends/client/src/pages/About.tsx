import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Star, Zap, Users, Compass, Shield, Heart, Layers, Radio, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const About = () => {
  const coreValues = [
    {
      icon: <Compass className="w-6 h-6" />,
      title: "導航，而非算命",
      desc: "我們不預測命運，而是給你一套 GPS，讓你能自主掌舵人生的方向。",
      color: "amber"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "能量，化為燃料",
      desc: "抽象的「能量」對我們來說沒有意義，除非它能轉化為實際行動的推進力。",
      color: "orange"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "共創，而非單打",
      desc: "我們集結各領域的專家，為你提供多維度的支持系統，而非單一老師的視角。",
      color: "stone"
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "堆疊，而非碎片",
      desc: "每個服務都是系統的一部分，彼此連動，而非散落的課程碎片。",
      color: "yellow"
    },
  ];

  const timeline = [
    { year: "2025.03.08", event: "靈域共創局正式成立，開啟多維度能量支持系統的新篇章。" },
    { year: "2025.03.14", event: "第一位共創夥伴正式加盟，共創生態系開始成形。" },
    { year: "2026 🔥", event: "推出「火馬年光之啟程系統」，為六十年一遇的大火提供導航方案。" },
    { year: "進行中", event: "SoulTrends 數位平台開發中，將靈魂數據與科技深度結合。" },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-amber-50/50 to-white">
        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-bold mb-8 border border-amber-200">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              Spirit Realm Co-creation Bureau
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              靈域<span className="text-amber-600 italic">共創</span>局
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-light">
              這不是一間算命館，<br />
              這是一個幫助你<span className="text-amber-700 font-bold border-b-2 border-amber-300">駕馭生命能量</span>的導航中心。
            </p>
          </motion.div>
        </div>

        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-100/30 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-100/40 rounded-full blur-[100px] -z-10" />
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-amber-600"></div>
                <span className="text-sm font-bold text-amber-700 tracking-widest uppercase">Our Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 leading-tight">
                我們相信，<br />
                靈性不該是逃避現實的<span className="text-amber-600">迷幻藥</span>，<br />
                而是讓你活得更清醒的<span className="text-amber-600">科學</span>。
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  在這個資訊爆炸的時代，我們每天被各種課程、方法、系統轟炸，卻越來越不知道自己是誰、該往哪裡去。
                </p>
                <p>
                  <strong className="text-slate-800">靈域共創局</strong>的存在，就是要把「抽象的能量」轉化為「具體的數據」，透過科技的鏡像，讓你看見那個原本就具足的自己。
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-amber-200/30 to-yellow-100/30 rounded-3xl blur-2xl"></div>
              <GlassCard className="p-10 relative bg-white/80 border-amber-100">
                <div className="text-6xl font-serif font-bold text-amber-600/20 mb-4">"</div>
                <p className="text-2xl font-serif text-slate-800 italic leading-relaxed mb-6">
                  我們不是要給你答案，<br />
                  我們是要給你<span className="text-amber-600 not-italic font-bold">導航系統</span>。
                </p>
                <div className="text-sm text-slate-500 font-medium">— 靈域共創局核心理念</div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-700 tracking-widest uppercase mb-4">Core Values</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">我們的核心價值觀</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <GlassCard key={idx} className="p-8 hover:shadow-xl transition-all duration-300 group bg-white border-stone-100">
                <div className={`w-14 h-14 rounded-2xl bg-${value.color}-50 flex items-center justify-center mb-6 text-${value.color}-600 group-hover:scale-110 transition-transform`}>
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-3">{value.title}</h4>
                <p className="text-slate-500 leading-relaxed">{value.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* The Ecosystem */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-700 tracking-widest uppercase mb-4">The Ecosystem</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">共創生態系</h3>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              靈域共創局由多位不同專長的導師共同組成，為你提供全方位的生命支持矩陣。
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: <Compass className="w-6 h-6" />, name: "光之啟程系統", desc: "個人導航矩陣：靈魂定位 + 能量校準 + 年度顯化關鍵字", tag: "Navigation" },
              { icon: <Heart className="w-6 h-6" />, name: "聆心之聲系統", desc: "關係轉譯科技：親子對話、伴侶溝通、內在小孩療癒", tag: "Relationship" },
              { icon: <Radio className="w-6 h-6" />, name: "頻率校準中樞", desc: "SOS 能量急救：24H 空間調頻、情緒急救、腦波釋放", tag: "Emergency" },
              { icon: <Shield className="w-6 h-6" />, name: "組織共創矩陣", desc: "企業靈魂顧問：團隊能量分析、人才適性測評", tag: "Enterprise" },
            ].map((system, idx) => (
              <div key={idx} className="flex gap-6 p-6 rounded-2xl bg-stone-50 hover:bg-amber-50/50 transition-colors border border-stone-100 group">
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-amber-600 flex-shrink-0 group-hover:scale-105 transition-transform">
                  {system.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">{system.tag}</div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">{system.name}</h4>
                  <p className="text-slate-500">{system.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-amber-400 tracking-widest uppercase mb-4">Our Journey</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold">品牌歷程</h3>
          </div>

          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start group">
                <div className="w-20 text-right flex-shrink-0">
                  <span className="text-2xl font-mono font-bold text-amber-400">{item.year}</span>
                </div>
                <div className="relative pt-1">
                  <div className="w-3 h-3 rounded-full bg-amber-500 group-hover:scale-125 transition-transform"></div>
                  {idx < timeline.length - 1 && <div className="absolute top-4 left-1 w-0.5 h-full bg-slate-700"></div>}
                </div>
                <p className="text-lg text-slate-300 group-hover:text-white transition-colors">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
            準備好讓生命<span className="text-amber-600">升級</span>了嗎？
          </h2>
          <p className="text-lg text-slate-500 mb-10">
            探索我們的服務，找到最適合你的導航方案。
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products">
              <button className="px-8 py-4 rounded-full bg-slate-900 text-white font-bold hover:bg-amber-600 transition-colors flex items-center gap-2 shadow-lg">
                探索服務 <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/lecturers">
              <button className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold border border-slate-200 hover:bg-slate-50 transition-colors">
                認識導師群
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
