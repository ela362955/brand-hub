import React from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, Heart, Shield, Anchor, Music } from 'lucide-react';
import ValueStack from '@/components/ValueStack';

const Business = () => {
  // Q1 主打：火馬年大禮包
  const fireHorseStack = {
    title: "THE STACK: 光之啟程系統",
    items: [
      { name: "2026 火馬年・如意塔與財寶船 (實體安座)", value: 9000, type: "main" as const, description: "包含 30天除障音檔 + 專屬社群，為你清理阻礙、放大願景。" },
      { name: "韋暄：30天 財富能量遠距下載", value: 3000, type: "bonus" as const, description: "每天幫你灌注能量燃料，解決「有運勢沒動力」的問題。" },
      { name: "映彤：2026 靈魂定位客製化報告", value: 4800, type: "bonus" as const, description: "講師親自解讀你的流年顯化關鍵字，非罐頭訊息。" },
      { name: "白高：豐盛頻率 24H 聽覺調頻", value: 990, type: "bonus" as const, description: "AI 生成 432Hz 環境音樂，調整空間磁場。" },
      { name: "炫聿：目標專注力與行動指南", value: 2400, type: "bonus" as const, description: "針對你的命盤，提供客製化的專注力建議。" },
      { name: "語蓁：居家平安與家庭和諧指南", value: 1500, type: "bonus" as const, description: "化解「後顧之憂」，讓你能全心衝刺事業。" },
      { name: "Bonus：好運發生手機桌布組 (4款)", value: 800, type: "gift" as const, description: "充滿生機與流動感的能量藝術圖。" },
    ],
    totalValue: 22490,
    offerPrice: 8800
  };

  // 長銷主打：桌遊
  const boardGameStack = {
    title: "THE STACK: 靈魂實踐桌遊組",
    items: [
      { name: "聆心之聲 實體桌遊組 (豪華盒裝)", value: 1680, type: "main" as const, description: "質感精品設計，不需要身心靈背景也能上手的翻譯機。" },
      { name: "「聽見你的內在小孩」引導冥想 (3段)", value: 1200, type: "bonus" as const, description: "跟著音檔做就好，解決「不會引導」的恐懼。" },
      { name: "親子對話・懶人包劇本 (PDF)", value: 990, type: "bonus" as const, description: "照著唸就能開啟深度對話，解決「不知道講什麼」的尷尬。" },
      { name: "線上牌卡解讀課程 (90分鐘)", value: 2600, type: "bonus" as const, description: "完整教學，確保你買回去能用到透徹。" },
      { name: "Bonus：水晶能量骰子 & 圖騰棋子組", value: 300, type: "gift" as const, description: "升級遊玩體驗。" },
    ],
    totalValue: 7450,
    offerPrice: 2980
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 rounded-full bg-purple-500/10 text-purple-600 text-sm font-bold mb-6 border border-purple-500/20">
              Spirit Realm Co-creation Bureau
            </div>
            <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              靈域共創局
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              將靈性智慧，轉化為落地的<span className="text-primary font-bold">生命燃料</span>。
              <br />這不是算命，這是你的人生推進器。
            </p>
          </motion.div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-gradient-to-b from-purple-50/50 to-white/0">
          <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-purple-300/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        </div>
      </section>

      {/* 1. Q1 HERO PRODUCT: FIRE HORSE PACKAGE */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Sales Copy */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight">
                  2026 火馬年，<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                    是一場避不開的大火。
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  你是否發現，傳統的安太歲、補財庫似乎越來越無感？因為 2026 是六十年一遇的「丙午火馬」，這股極致的火能量，不是拿水桶就能澆熄的。
                </p>
                <p className="text-lg font-medium text-foreground leading-relaxed">
                  火，可以毀滅森林，也可以是火箭升空的推進燃料。
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  我們集結了 7 位不同領域的老師，打造了這套<b>「光之啟程系統」</b>。這不是要你逃避火，而是給你一套完整的<b>導航與燃料系統</b>，讓這場大火成為你人生翻轉的動力。
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Shield className="w-5 h-5 text-orange-500" />, text: "如意塔除障" },
                  { icon: <Anchor className="w-5 h-5 text-orange-500" />, text: "財寶船顯化" },
                  { icon: <Zap className="w-5 h-5 text-orange-500" />, text: "能量每日下載" },
                  { icon: <Sparkles className="w-5 h-5 text-orange-500" />, text: "靈魂顯化報告" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg border border-orange-100">
                    {item.icon}
                    <span className="font-bold text-orange-900">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Value Stack */}
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-200 to-red-200 opacity-20 blur-2xl rounded-full" />
              <ValueStack
                title={fireHorseStack.title}
                items={fireHorseStack.items}
                totalValue={fireHorseStack.totalValue}
                offerPrice={fireHorseStack.offerPrice}
                ctaText="啟動火馬能量 (限額發售)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BOARD GAME */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              聆心之聲：靈魂實踐桌遊
            </h2>
            <p className="text-xl text-muted-foreground">
              這不是桌遊，這是一台「不需要身心靈背景」就能聽懂內在聲音的翻譯機。
            </p>
          </div>

          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <GlassCard className="p-8">
                <h3 className="text-2xl font-bold mb-4">為什麼你需要這套工具？</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0" />
                    <span><b>對於媽媽：</b>不知道怎麼跟孩子聊心事？這套牌卡幫你把「說教」變成「好玩的遊戲」。</span>
                  </li>
                  <li className="flex gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0" />
                    <span><b>對於自己：</b>當你迷惘時，不需要花大錢找諮詢師，這套工具就是你 24 小時的隨身教練。</span>
                  </li>
                  <li className="flex gap-3">
                    <Check className="w-6 h-6 text-primary flex-shrink-0" />
                    <span><b>對於專業工作者：</b>它是最完美的個案破冰工具，瞬間拉近距離。</span>
                  </li>
                </ul>
              </GlassCard>
            </div>
            <div className="w-full lg:w-1/2">
              <ValueStack
                title={boardGameStack.title}
                items={boardGameStack.items}
                totalValue={boardGameStack.totalValue}
                offerPrice={boardGameStack.offerPrice}
                ctaText="把翻譯機帶回家"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOS KIT */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-10 bg-gradient-to-br from-primary to-purple-700 text-white flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold w-fit mb-6">
                  <Heart className="w-4 h-4 fill-white" />
                  SOS 急救專用
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4">情緒急救箱 (SOS Kit)</h2>
                <p className="opacity-90 leading-relaxed mb-6">
                  當你感到極度焦慮、迷惘，無法思考時，你不需要大道理，你需要的是像「止痛藥」一樣的能量急救。
                </p>
                <ul className="space-y-3 text-sm opacity-90">
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4" /> 15分鐘 靈魂校準 (映彤)</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4" /> 7天 能量清理 (韋暄)</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4" /> 腦波釋放音頻 (柔安)</li>
                </ul>
              </div>
              <div className="p-10 flex flex-col justify-center items-center text-center">
                <h3 className="text-gray-500 font-bold mb-2">總價值 $3,135</h3>
                <div className="text-5xl font-serif font-bold text-foreground mb-2">$666</div>
                <div className="text-sm text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full mb-8">
                  低於 2 折・限時提供
                </div>
                <Button className="w-full h-12 rounded-full text-lg">
                  領取急救包
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  *這不是課程，這是能量救援。購買後立即開通。
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

    </Layout>
  );
};

export default Business;
