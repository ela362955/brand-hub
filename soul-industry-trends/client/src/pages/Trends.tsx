import React from 'react';
import Layout from '@/components/Layout';
import TrendChart from '@/components/TrendChart';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';

const Trends = () => {
  const markets = [
    {
      title: "Personal Development",
      subtitle: "個人成長市場",
      desc: "隨著 AI 焦慮升高，人類對於「自我認知」的需求來到歷史高點。這不再是奢侈品，而是剛需。",
      stat: "$67.2B"
    },
    {
      title: "Personality Assessment",
      subtitle: "性格測評市場",
      desc: "企業與個人都在尋求更精準的識人工具。AI 驅動的動態測評正在取代傳統靜態問卷。",
      stat: "$24.3B"
    },
    {
      title: "Spiritual Wellness",
      subtitle: "靈性療癒經濟",
      desc: "全球 Wellness 經濟產值達 7 兆美元，其中「心靈健康」成長最快，成為新的藍海。",
      stat: "Top 3"
    }
  ];

  const emergingTrends = [
    {
      id: 1,
      title: "Hyper-Personalized Guidance",
      zh: "超個人化靈性指引",
      desc: "AI 能記住你的生命故事，提供比傳統算命更懂你的即時指引。"
    },
    {
      id: 2,
      title: "Digital Detox & Analog Return",
      zh: "數位排毒與類比回歸",
      desc: "科技越進步，人類越渴望真實的觸感、儀式感與大自然的連結。"
    },
    {
      id: 3,
      title: "Corporate SQ",
      zh: "企業靈性商數",
      desc: "靈性智商 (SQ) 將成為繼 EQ 之後，新一代領導者必備的核心能力。"
    },
    {
      id: 4,
      title: "Micro-dosing Healing",
      zh: "微劑量療癒常態化",
      desc: "透過微小的儀式、冥想或輔助工具，讓療癒融入日常生活的每一刻。"
    },
    {
      id: 5,
      title: "Ancestral & Root Connection",
      zh: "祖先與根源連結",
      desc: "在失根的時代，人們開始渴望尋回家族的根源與力量 (Family Constellations)。"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* HERO SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
            2025-2030 Report
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            The Golden Era of <br />
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Inner Exploration
            </span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xl">
            內在探索產業的黃金五年已經到來。這不只是一場市場變革，更是一場人類集體意識的升級。
          </p>
        </motion.div>

        {/* 1. CORE MARKETS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {markets.map((item, index) => (
            <GlassCard key={index} hoverEffect delay={index * 0.1} className="relative overflow-hidden group">
              <div className="absolute -right-6 -top-6 text-8xl font-serif font-bold text-primary/5 select-none transition-all group-hover:text-primary/10">
                {item.stat}
              </div>
              <h3 className="text-2xl font-serif font-bold mb-1 relative z-10">{item.title}</h3>
              <p className="text-sm font-bold text-primary mb-4 uppercase tracking-wider">{item.subtitle}</p>
              <p className="text-muted-foreground relative z-10 leading-relaxed">
                {item.desc}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* 2. CHART SECTION */}
        <div className="mb-24">
          <GlassCard className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/3">
                <h3 className="text-3xl font-serif font-bold mb-4">百億美元的機會點</h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  根據最新模型推估，未來五年「結合 AI 的靈性服務」產值將翻倍成長。這條曲線代表的不只是金錢，而是人類對「答案」的渴望。
                </p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="font-medium text-muted-foreground">2026 預測產值</span>
                    <span className="font-bold text-2xl text-primary">$75B</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="font-medium text-muted-foreground">CAGR (年複合成長率)</span>
                    <span className="font-bold text-2xl text-secondary">12.8%</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-2/3">
                <TrendChart />
              </div>
            </div>
          </GlassCard>
        </div>

        {/* 3. 5 EMERGING TRENDS */}
        <div className="mb-24">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">五大新興趨勢 (Emerging Trends)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergingTrends.map((trend, idx) => (
              <motion.div
                key={trend.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/50 backdrop-blur-sm border border-white/60 p-6 rounded-xl hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mb-4">
                  {trend.id}
                </div>
                <h4 className="text-lg font-bold mb-1">{trend.title}</h4>
                <p className="text-sm text-primary font-medium mb-3">{trend.zh}</p>
                <p className="text-sm text-muted-foreground">{trend.desc}</p>
              </motion.div>
            ))}
            {/* CTA Box */}
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 rounded-xl flex flex-col justify-center items-center text-center border border-primary/20">
              <h4 className="text-xl font-bold mb-2">Soul Root 的機會</h4>
              <p className="text-sm text-muted-foreground mb-4">我們正站在這五大趨勢的交會點。</p>
              <button className="px-6 py-2 bg-primary text-white rounded-full text-sm font-bold shadow-lg hover:bg-primary/90 transition-all">
                加入共創局
              </button>
            </div>
          </div>
        </div>

        {/* CONCLUSION */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-serif font-bold mb-6">為什麼是現在？ (Why Now?)</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            在這個數據氾濫但意義匱乏的時代，誰能掌握「數據護城河 (Data Moat)」與「生態系 (Ecosystem)」，誰就能定義下一個時代的信仰。<br /><br />
            <strong className="text-primary">Soul Root</strong> 不只是一個測驗，它是通往這個新世界的入口。
          </p>
        </div>

      </div>
    </Layout>
  );
};

export default Trends;
