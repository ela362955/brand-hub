import { motion } from "framer-motion";
import { Heart, Star, Crown, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { useLocation } from "wouter";

import Layout from "@/components/Layout";

export default function Support() {
  const [, setLocation] = useLocation();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const handlePayment = (url: string) => {
    // In a real app, this would redirect to the payment gateway
    // window.location.href = url;
    window.open(url, '_blank');
  };

  return (
    <Layout>
      <div className="min-h-screen pt-20 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-12"
        >
          {/* Header Section */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              支持我們的旅程
              <span className="block text-2xl md:text-3xl mt-2 text-muted-foreground font-sans font-normal">
                一同共創未來
              </span>
            </motion.h1>
            <motion.p
              variants={item}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              您的支持將成為我們推動靈性產業創新與發展的重要動力。
              <br className="hidden md:block" />
              讓我們共同創造一個更具覺知與共融的未來。
            </motion.p>
          </div>

          {/* Benefits/Vision Section */}
          <motion.div
            variants={item}
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
          >
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">加速創新</h3>
              <p className="text-sm text-muted-foreground">您的資金將用於開發更先進的靈性探索工具。</p>
            </div>
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary-foreground">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">穩定營運</h3>
              <p className="text-sm text-muted-foreground">協助我們建立可持續的商業模式與團隊。</p>
            </div>
            <div className="glass-card p-6 rounded-xl flex flex-col items-center text-center space-y-3">
              <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg">社群回饋</h3>
              <p className="text-sm text-muted-foreground">支持我們持續產出高品質的免費知識內容。</p>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <motion.div
            variants={item}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {/* Tier 1 */}
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="h-24 w-24" />
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold">種子贊助</h3>
                <p className="text-sm text-muted-foreground mt-1">成為我們成長的養分</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold">$100</span>
                <span className="text-muted-foreground"> / 一次性</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>獲得電子感謝函</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>優先收到產品更新通知</span>
                </li>
              </ul>
              <button
                onClick={() => handlePayment("#")} // TODO: Replace with generic payment link
                className="w-full py-3 px-4 bg-secondary/50 hover:bg-secondary/70 text-secondary-foreground rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                立即贊助 <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Tier 2 - Featured */}
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden ring-2 ring-primary/20 hover:ring-primary/50 transition-all transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-b-lg shadow-sm">
                最受歡迎
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Crown className="h-24 w-24" />
              </div>
              <div className="mb-4 mt-2">
                <h3 className="text-xl font-bold text-primary">核心支持</h3>
                <p className="text-sm text-muted-foreground mt-1">與我們深度連結</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">$1,000</span>
                <span className="text-muted-foreground"> / 一次性</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>包含所有種子贊助福利</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>列名於網站感謝名單</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>早期產品測試資格</span>
                </li>
              </ul>
              <button
                onClick={() => handlePayment("#")} // TODO: Replace with generic payment link
                className="w-full py-3 px-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                成為核心支持者 <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Tier 3 */}
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Heart className="h-24 w-24" />
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold">企業 / 訂製</h3>
                <p className="text-sm text-muted-foreground mt-1">為大型合作夥伴設計</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl font-bold">客製化金額</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>專屬合作方案洽談</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>品牌聯名曝光機會</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>定期成果報告</span>
                </li>
              </ul>
              <button
                onClick={() => window.location.href = "mailto:contact@example.com"}
                className="w-full py-3 px-4 bg-secondary/50 hover:bg-secondary/70 text-secondary-foreground rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                聯繫我們 <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Footer Note */}
          <motion.div variants={item} className="text-center text-sm text-muted-foreground max-w-2xl mx-auto border-t border-border pt-8 mt-12">
            <p>
              *所有的贊助款項將開立正式發票（如適用）。<br />
              如您有任何疑問，請隨時聯繫我們的團隊。
            </p>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
}
