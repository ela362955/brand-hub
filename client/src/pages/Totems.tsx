import React from 'react';
import Layout from '@/components/Layout';
import TotemShowcase from '@/components/TotemShowcase';
import { motion } from 'framer-motion';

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
      </div>
    </Layout>
  );
};

export default Totems;
