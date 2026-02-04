import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, BarChart3, Users, Zap, Target, Shield, Heart } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export default function Enterprise() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#fdfbf7] font-sans text-foreground">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                S
              </div>
              <span className="font-bold text-xl tracking-tight">Soul Trends</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost">個人測驗</Button>
            </Link>
            <Button>預約諮詢</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center space-y-8">
            <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              企業靈性商數 (Corporate SQ) 解決方案
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              解鎖團隊的<br/>
              <span className="text-primary">靈魂潛能與協作優勢</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              超越傳統績效評估。透過「靈魂根源分析」，深入理解團隊成員的內在驅動力，
              打造高信任、高創造力的靈性企業文化。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="h-12 px-8 text-lg rounded-full">
                申請團隊診斷 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full">
                下載解決方案白皮書
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-b from-primary/5 to-transparent rounded-full blur-3xl -z-10" />
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">為什麼企業需要「靈性商數」？</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              在 AI 時代，技能可以被替代，但「靈魂特質」無法複製。
              了解員工的靈魂原型，是釋放組織潛能的關鍵。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg bg-slate-50/50">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
                <CardTitle>精準的人才配置</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  不再僅憑履歷分工。將「開創者」放在突破端，「守護者」放在營運端，讓每個人在最順流的位置發光。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-slate-50/50">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 text-purple-600">
                  <Zap className="w-6 h-6" />
                </div>
                <CardTitle>激發團隊化學反應</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  利用「五大元素互補」理論（如火生土），科學化地組建高績效小組，減少內耗，提升協作默契。
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-slate-50/50">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 text-green-600">
                  <Heart className="w-6 h-6" />
                </div>
                <CardTitle>提升心理安全感</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  當管理者理解員工的「靈魂渴望」與「恐懼」，溝通將從「要求」轉為「賦能」，大幅降低離職率。
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Offerings */}
      <section className="py-24 bg-[#fdfbf7]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                全方位的企業靈魂解決方案
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">團隊靈魂雷達圖 (Team Soul Radar)</h3>
                    <p className="text-muted-foreground">視覺化呈現團隊的能量分佈。是偏向「行動的火」還是「穩定的土」？一眼看穿團隊體質。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">領導力與天賦對接</h3>
                    <p className="text-muted-foreground">協助管理者識別自己的領導風格原型，並學習如何激勵不同屬性的部屬。</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">企業文化工作坊</h3>
                    <p className="text-muted-foreground">透過深度的引導式工作坊，讓團隊成員互相揭露靈魂藍圖，建立深層信任。</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Visual Placeholder for Dashboard/Report */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-3xl blur-2xl transform rotate-3"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl border p-6 space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Team Analysis</div>
                    <div className="font-bold text-xl">行銷部 - 靈魂能量分佈</div>
                  </div>
                  <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">健康度: 優良</div>
                </div>
                <div className="h-64 bg-slate-50 rounded-xl flex items-center justify-center border border-dashed border-slate-300">
                  <span className="text-muted-foreground text-sm">Interactive Team Radar Chart</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 bg-red-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-red-600">45%</div>
                    <div className="text-xs text-red-800">赤鷹 (行動)</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">30%</div>
                    <div className="text-xs text-blue-800">風語 (溝通)</div>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-lg text-center">
                    <div className="text-2xl font-bold text-amber-600">25%</div>
                    <div className="text-xs text-amber-800">玄鹿 (穩定)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section className="py-24 bg-white">
        <div className="container max-w-4xl">
          <div className="bg-primary/5 rounded-3xl p-8 md:p-16 text-center space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">準備好升級您的團隊了嗎？</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              預約 30 分鐘免費諮詢，讓我們為您展示如何運用「靈魂數據」驅動商業成長。
            </p>
            
            <form className="max-w-md mx-auto space-y-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">姓名</label>
                  <Input placeholder="您的姓名" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">公司名稱</label>
                  <Input placeholder="公司名稱" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">工作 Email</label>
                <Input type="email" placeholder="name@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">需求描述</label>
                <Textarea placeholder="請簡述您的團隊規模與目前面臨的挑戰..." />
              </div>
              <Button className="w-full h-12 text-lg rounded-xl" type="submit">
                送出諮詢申請
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-400 text-sm">
        <div className="container text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-white font-bold text-xl mb-4">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">S</div>
            Soul Trends Enterprise
          </div>
          <p>&copy; 2026 Soul Industry Trends. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
