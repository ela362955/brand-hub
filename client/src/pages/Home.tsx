import React from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { ArrowRight, Sparkles, Users, Globe, BookOpen } from 'lucide-react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import TotemShowcase from '@/components/TotemShowcase';

const Home = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* 1. Platform Insight Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
        {/* Abstract Tech/Soul Background - Reduced noise, high elegance */}
        <div className="absolute inset-0 z-0 bg-primary overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-foreground/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-block px-4 py-2 border border-primary-foreground/20 rounded-full bg-primary-foreground/5 backdrop-blur-md text-secondary font-mono text-sm mb-8">
              2026 全球靈性產業趨勢報告
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 tracking-tight">
              靈域共創局<br />
              <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary via-amber-200 to-secondary text-4xl md:text-6xl block mt-2">
                Spirit Realm Co-Creation
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              連結全球靈性智慧與科技數據，<br />打造華人世界最具影響力的身心靈產業生態系。
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/trends">
                <button className="px-8 py-4 bg-secondary text-primary rounded-full font-bold hover:bg-amber-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-secondary/20">
                  <BookOpen className="w-5 h-5" />
                  閱讀 2026 趨勢報告
                </button>
              </Link>
              <button className="px-8 py-4 border border-primary-foreground/30 text-primary-foreground rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm">
                探索平台願景
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Our Experts (Lecturers) */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
              匯聚頂尖靈魂導師
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              我們嚴選在各領域深耕的專家，從天賦探索、商業落地到身心療癒，提供全方位的生命指引。
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Featured: Ela */}
            <Link href="/creators/ela">
              <div className="group cursor-pointer relative h-[400px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="absolute inset-0 bg-slate-200">
                  <div className="w-full h-full bg-gradient-to-b from-transparent to-slate-900/80 absolute inset-0 z-10" />
                  {/* Image Placeholder */}
                  <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100">
                    [映彤 Fay]
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                  <div className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">Original Soul</div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">映彤 Fay</h3>
                  <p className="text-slate-300 text-sm line-clamp-2 mb-4">
                    原始靈探索系統創辦人，協助妳找回靈魂的原廠設定。
                  </p>
                  <span className="inline-flex items-center gap-2 text-white text-sm font-bold border-b border-white pb-0.5 group-hover:border-emerald-300 transition-colors">
                    進入個人首頁 <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Placeholders for other 7 lecturers */}
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="group relative h-[400px] rounded-2xl overflow-hidden bg-white border border-slate-100 hover:border-violet-200 hover:shadow-xl transition-all">
                <div className="h-1/2 bg-slate-50 flex items-center justify-center text-slate-300">
                  Top Expert {i + 2}
                </div>
                <div className="p-6">
                  <div className="text-violet-500 text-xs font-bold uppercase tracking-wider mb-2">Expertise</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">即將登場</h3>
                  <p className="text-slate-500 text-sm mb-4">
                    來自全球的頂尖導師，敬請期待。
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Global Impact Stats */}
      <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-emerald-300 mb-2">50+</div>
              <div className="text-slate-400">涵蓋國家數據</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-sky-300 mb-2">100+</div>
              <div className="text-slate-400">訪談靈性領袖</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-indigo-300 mb-2">300%</div>
              <div className="text-slate-400">預測產業成長</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Tools (Totems) */}
      <div className="relative py-24 bg-white">
        <div className="container mx-auto px-4 mb-12 text-center">
          <h2 className="text-3xl font-serif font-bold text-slate-900">探索您的靈魂圖騰</h2>
          <p className="text-slate-500 mt-2">結合科技與靈性的視覺化引導</p>
        </div>
        <TotemShowcase />
      </div>

    </Layout>
  );
};

export default Home;
