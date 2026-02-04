import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Star, Heart, Sparkles, Quote, ChevronRight } from 'lucide-react';
import { Link } from 'wouter';

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-violet-100 text-violet-600 text-sm font-medium mb-6">
              關於映彤與原始靈
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              妳不是不夠好，<br />妳只是從來沒有被<span className="text-violet-600">好好看懂</span>。
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              原始靈探索，是一套幫助人「認識自己、理解自己、活出自己」的靈魂屬性探索系統。
            </p>
          </motion.div>
        </div>

        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-100 rounded-full blur-[80px] -z-10 opacity-60" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100 rounded-full blur-[80px] -z-10 opacity-60" />
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-6">
              <h2 className="text-3xl font-serif font-bold text-slate-800">為什麼會誕生「原始靈探索」？</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  我是映彤 (Fay)。在成長過程中，我長期處在「懂事、壓抑、照顧他人」的角色裡，卻很少有人真正教我：
                  <strong className="text-slate-800">「你是誰？你可以怎麼活？」</strong>
                </p>
                <p>
                  長大後接觸靈性、心理、自我成長工具，發現多數方法「太抽象、太理論、太難落地」，於是開始思考一件事：
                </p>
                <div className="pl-4 border-l-4 border-violet-300 italic text-slate-700 bg-slate-50 p-4 rounded-r-lg">
                  「能不能有一套工具，讓孩子、大人、沒有靈性背景的人，也能看懂自己？」
                </div>
                <p>
                  詳細這就是 **「原始靈探索系統」** 的誕生——把靈魂能量「角色化、圖像化、故事化、工具化」，讓「認識自己」不再困難。
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-square rounded-2xl bg-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  [映彤故事照片]
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Methodology */}
      <section className="py-20 bg-[#FDFBF7]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-slate-800 mb-4">我們如何協助妳？</h2>
            <p className="text-slate-600">透過五大核心工具，將抽象的靈魂概念轉化為具體的生命指引。</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "靈魂屬性測驗", desc: "快速找出核心靈魂角色，附完整解析。", icon: <Star className="text-amber-500" /> },
              { title: "20 種靈魂角色系統", desc: "看懂內在特質、情感模式與天賦方向。", icon: <Sparkles className="text-violet-500" /> },
              { title: "《聆心之聲》圖卡", desc: "不只是占卜，而是陪伴親子與自己的對話工具。", icon: <Heart className="text-rose-500" /> },
              { title: "靈魂動畫故事", desc: "用簡單的故事，療癒內在受傷的小孩。", icon: <Quote className="text-sky-500" /> },
              { title: "陪跑與實踐引導", desc: "把「知道」轉化為「做到」，在生活中落地。", icon: <ChevronRight className="text-emerald-500" /> },
            ].map((item, idx) => (
              <GlassCard key={idx} className="p-6 hover:shadow-lg transition-all">
                <div className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500">
                  {item.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold text-slate-800 mb-10">原始靈探索適合誰？</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "想更了解自己的大人",
              "正在迷惘、轉換人生階段的人",
              "想更理解孩子、伴侶、家人的人",
              "身心靈工作者、老師、陪伴者",
              "不想被標籤、但想找到方向的人"
            ].map((tag, idx) => (
              <span key={idx} className="px-6 py-3 rounded-full bg-slate-50 text-slate-700 font-medium border border-slate-100 hover:bg-violet-50 hover:border-violet-100 hover:text-violet-700 transition-colors">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-violet-50 to-fuchsia-50 border border-violet-100">
            <h3 className="text-xl font-bold text-violet-800 mb-2">不需要任何靈性背景，只需要一件事：</h3>
            <p className="text-2xl font-serif text-slate-800">
              願意理解自己。
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-serif font-bold mb-6">準備好開始這趟旅程了嗎？</h2>
          <p className="text-violet-200 mb-10">
            原始靈探索不是要改變妳，而是幫助妳——回到妳原本就有的樣子。
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/">
              <button className="px-8 py-4 rounded-full bg-violet-600 font-bold hover:bg-violet-500 transition-colors">
                開始測驗
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
