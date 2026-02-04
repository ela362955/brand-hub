import React from 'react';
import Layout from '@/components/Layout';
import TotemShowcase from '@/components/TotemShowcase';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { ROLES, ELEMENT_NAMES } from '@/lib/soulData';

const Totems = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">靈魂圖騰全覽</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            五大圖騰象徵著產業生態系中的不同角色與能量，缺一不可。
          </p>
        </motion.div>

        <TotemShowcase />

        {/* 20 Soul Roles Grid */}
        <div className="mt-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">20 種靈魂角色原型</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              每一個靈魂都有獨特的藍圖。透過五大元素與三大維度的交織，衍生出 20 種獨特的靈魂角色。
              <br />您屬於哪一種？
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(ROLES).map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-6 border border-slate-100 group"
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-20 h-20 mb-4 rounded-full overflow-hidden bg-slate-50 group-hover:scale-110 transition-transform duration-300">
                    <img src={role.icon} alt={role.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="mb-2">
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      {ELEMENT_NAMES[role.element].chinese} × {role.primary_subdimension === 'self_awakening' ? '自我覺醒' : role.primary_subdimension === 'social_impact' ? '社會影響' : '創新能力'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-3 text-slate-800">{role.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-grow">
                    {role.description}
                  </p>
                  <div className="w-full pt-4 border-t border-slate-100">
                    <p className="text-xs font-serif italic text-amber-600">
                      "{role.blessing}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Origins Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="prose prose-lg text-muted-foreground">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">圖騰的起源</h3>
            <p>
              這些圖騰並非憑空想像，而是經過深度的產業訪談與心理原型分析後提煉而出的象徵。每一個線條都代表著一種特定的行為模式與價值觀。
            </p>
            <p>
              在快速變動的市場中，了解自己的「靈魂原型」，能幫助企業與個人找到最適合的發展定位。
            </p>
          </div>
          <div className="prose prose-lg text-muted-foreground">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">如何運用圖騰</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-foreground">自我覺察：</strong> 辨識目前的能量狀態。</li>
              <li><strong className="text-foreground">團隊組建：</strong> 尋找互補的圖騰夥伴。</li>
              <li><strong className="text-foreground">策略制定：</strong> 根據圖騰特質制定發展策略。</li>
            </ul>
          </div>
        </div>

        {/* Paid CTA Section */}
        <div className="mt-24 mb-12">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 md:p-16 text-center shadow-2xl">
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <Sparkles className="w-64 h-64" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative z-10 max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">想要更深入了解您的靈魂藍圖？</h2>
              <p className="text-slate-300 text-lg md:text-xl mb-10 leading-relaxed">
                20 種角色只是開始。透過「靈魂根源多維度測驗」，您將獲得一份超過 30 頁的完整靈魂報告，
                深度解析您的先天主能量 (Rose Gold) 與當前修煉課題 (Silver)，並提供具體的落地建議。
              </p>

              <Link href="/products">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg px-8 py-6 h-auto shadow-[0_0_20px_rgba(245,158,11,0.5)] rounded-full group"
                >
                  <Sparkles className="w-5 h-5 mr-2 group-hover:animate-spin" />
                  前往進行多維度深度測驗 (付費)
                </Button>
              </Link>

              <p className="mt-6 text-sm text-slate-400">
                已有超過 1,200 位學員透過測驗找到人生方向
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Totems;
