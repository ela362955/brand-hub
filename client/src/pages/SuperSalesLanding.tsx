import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Trophy,
    Brain,
    Rocket,
    Heart,
    ArrowRight,
    CheckCircle2,
    Quote
} from "lucide-react";

// Registration Links - Editable
const REGISTRATION_LINK_SALES = 'https://students.sales-no1.com/event.php?seq=1833&code=TW000&scode='; // AI Era Sales
const REGISTRATION_LINK_TOTAL = '#'; // Total Transformation (Placeholder for now)

export default function SuperSalesLanding() {
    return (
        <div className="min-h-screen bg-[#F6F4EF]">
            {/* Hero Section */}
            <section className="relative pt-24 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#E6D3A3]/20 via-transparent to-[#F8C1BF]/20" />

                <div className="container px-4 mx-auto relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6D3A3]/30 text-[#8B7355] mb-8 animate-fade-in">
                        <Trophy className="w-4 h-4" />
                        <span className="text-sm font-medium tracking-wide">2026 雙引擎啟動</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-[#5A4A4A] mb-8 leading-tight">
                        不要只是努力跑，<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B7355] to-[#D4A017]">要往對的方向跑</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[#8E8E8E] mb-12 max-w-3xl mx-auto leading-relaxed">
                        兩套重塑我大腦作業系統的傳奇課程：<br />
                        <span className="font-bold text-[#5A4A4A]">「AI 時代業務的成交邏輯」</span> × <span className="font-bold text-[#5A4A4A]">「潛意識的信念重寫」</span>
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="bg-[#D4A017] hover:bg-[#D4A017]/90 text-white font-bold px-8 py-6 text-lg rounded-full shadow-lg"
                            onClick={() => document.getElementById('sales-section')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            探索業務競爭力
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-[#5A4A4A] text-[#5A4A4A] hover:bg-[#5A4A4A]/5 font-bold px-8 py-6 text-lg rounded-full"
                            onClick={() => document.getElementById('total-section')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            探索完全改變
                        </Button>
                    </div>
                </div>
            </section>

            {/* Yingtong's Transformation Story */}
            <section className="py-24 bg-white">
                <div className="container px-4 mx-auto max-w-5xl">
                    <div className="flex flex-col md:flex-row gap-16 items-start">
                        <div className="w-full md:w-1/3 relative">
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="/images/yingtong-profile.jpg"
                                    alt="映彤"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop";
                                    }}
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                                <Quote className="w-8 h-8 text-[#E6D3A3] mb-2" />
                                <p className="text-[#5A4A4A] font-medium text-sm">
                                    我不再把自己縮小，因為我知道我的價值值得被看見。
                                </p>
                            </div>
                        </div>

                        <div className="w-full md:w-2/3">
                            <h2 className="text-3xl font-bold text-[#5A4A4A] mb-8">
                                從「不敢談錢」到「理直氣壯的價值」
                            </h2>
                            <div className="space-y-6 text-lg text-[#5A4A4A]/80 leading-relaxed">
                                <p>
                                    以前的我，其實很有能力，也很有故事。但我心裡一直卡著一個關鍵點：
                                    <br />
                                    <strong className="text-[#D4A017]">「我不知道，這些東西值不值得被拿出來賣。」</strong>
                                </p>
                                <p>
                                    我會分享、會陪伴、會付出，但只要一牽涉到「成交」和「收費」，我就退縮。
                                    我怕被覺得功利，怕破壞關係，怕自己不夠資格。
                                </p>
                                <p className="bg-[#F6F4EF] p-6 rounded-xl border-l-4 border-[#D4A017] italic text-[#5A4A4A]">
                                    直到這兩堂課點醒了我一句話：<br />
                                    <span className="text-xl font-bold not-italic mt-2 block">
                                        「你不敢賣，其實是在阻擋別人被幫助。」
                                    </span>
                                </p>
                                <p>
                                    那一刻我才明白，銷售不是推銷，而是讓對的人走向對的改變。
                                    這兩套系統，一套教我<strong className="text-[#5A4A4A]">「如何開口」</strong>，一套教我<strong className="text-[#5A4A4A]">「如何相信自己」</strong>。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course 1: AI Era Sales Competitiveness */}
            <section id="sales-section" className="py-24 bg-[#5A4A4A] text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute md:top-0 md:right-0 w-96 h-96 bg-[#D4A017]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="container px-4 mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-full md:w-1/2">
                            <div className="inline-block bg-[#D4A017] text-white px-4 py-1 rounded-full text-sm font-bold mb-6">
                                引擎一：外在實戰力
                            </div>
                            <h2 className="text-4xl font-bold mb-6">
                                AI 時代業務競爭力<br />
                                <span className="text-[#E6D3A3] text-2xl font-normal block mt-2">（原：超級業務競爭力）</span>
                            </h2>
                            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                                這不是在教你話術，這是在重新打造你的「業務人格」。
                                在 AI 時代，資訊不再值錢，值錢的是你「敢開口、能成交、會服務」的溫度與信任感。
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    "不講理論，只教怎麼開發、怎麼成交",
                                    "如何用個人故事，讓產品不銷而銷",
                                    "AI 時代下，業務如何建立無可取代的個人品牌"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-[#D4A017] flex-shrink-0" />
                                        <span className="text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                size="lg"
                                className="bg-[#E6D3A3] hover:bg-[#E6D3A3]/90 text-[#5A4A4A] font-bold px-8 py-6 text-lg rounded-full"
                                onClick={() => window.open(REGISTRATION_LINK_SALES, '_blank')}
                            >
                                立即免費報名 (限時) <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                        <div className="w-full md:w-1/2">
                            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                                <CardContent className="p-8">
                                    <h3 className="text-xl font-bold text-[#E6D3A3] mb-4">這堂課帶給我的改變：</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 bg-white/5 rounded-lg">
                                            <h4 className="font-bold mb-1">我敢開口了</h4>
                                            <p className="text-sm text-gray-300">不再等完美、不再等被邀請，而是知道「我現在站出來，就已經足夠」。</p>
                                        </div>
                                        <div className="p-4 bg-white/5 rounded-lg">
                                            <h4 className="font-bold mb-1">我敢收費了</h4>
                                            <p className="text-sm text-gray-300">不是因為想賺錢，而是因為我願意為這份改變負責到底。</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course 2: Total Transformation */}
            <section id="total-section" className="py-24 bg-[#F8F6F1] relative">
                <div className="container px-4 mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                        <div className="w-full md:w-1/2">
                            <div className="inline-block bg-[#F8C1BF] text-[#5A4A4A] px-4 py-1 rounded-full text-sm font-bold mb-6">
                                引擎二：內在原動力
                            </div>
                            <h2 className="text-4xl font-bold text-[#5A4A4A] mb-6">
                                完全改變 Total Transformation<br />
                                <span className="text-[#8E8E8E] text-2xl font-normal block mt-2">NAC 潛意識重建工程</span>
                            </h2>
                            <div className="space-y-6 text-[#5A4A4A]/80 text-lg leading-relaxed mb-8">
                                <p>
                                    從前我為了愛說謊、翻山越嶺，甚至為了前夫跟父母斷絕關係。
                                    換來的卻是背叛，是在我生產時、坐月子時的冷漠與外遇。
                                </p>
                                <p>
                                    曾覺得自己不值得活下去，只能為了孩子勉強撐著。
                                    我不相信愛情，也不再相信男人。
                                </p>
                                <p className="font-bold text-[#F8C1BF]">
                                    直到走進這堂課，我才驚覺：<br />
                                    原來我一直在用「犧牲」來換取愛，卻忘了怎麼「愛自己」。
                                </p>
                                <p>
                                    透過佳興老師的引導，我修復了與家人的關係，也終於看見——
                                    <span className="font-bold text-[#5A4A4A]">原來我的另一半（崴哥）一直這麼愛我。</span>
                                </p>
                                <p>
                                    現在的我，能被愛、也能去愛。這是我人生最重要的一次「重生」。
                                </p>
                            </div>

                            <ul className="space-y-4 mb-10 text-[#5A4A4A]">
                                {[
                                    "Day 1: 找出限制性信念 (你的人生劇本是誰寫的？)",
                                    "Day 2: NAC 神經鏈調整術 (瞬間戒除壞習慣)",
                                    "Day 3: 重塑金錢藍圖 (你只賺得到你潛意識相信的錢)"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Brain className="w-6 h-6 text-[#F8C1BF] flex-shrink-0" />
                                        <span className="text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                size="lg"
                                className="bg-[#5A4A4A] hover:bg-[#5A4A4A]/90 text-white font-bold px-8 py-6 text-lg rounded-full"
                                onClick={() => alert("請私訊映彤預約下一梯次名額！")}
                            >
                                我也想找回幸福的力量 <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                        <div className="w-full md:w-1/2">
                            <Card className="bg-white border-none shadow-xl">
                                <CardContent className="p-8">
                                    <h3 className="text-xl font-bold text-[#F8C1BF] mb-4">最震撼我的一句話：</h3>
                                    <div className="text-center py-8">
                                        <p className="text-2xl font-bold text-[#5A4A4A] leading-relaxed mb-4">
                                            「這輩子，你只賺得到<br />
                                            你<span className="text-[#F8C1BF]">極致渴望</span>要賺的錢！」
                                        </p>
                                        <div className="w-16 h-1 bg-[#F8C1BF] mx-auto rounded-full"></div>
                                        <p className="mt-4 text-[#8E8E8E] italic">
                                            改變，從來不是因為你準備好了，<br />
                                            而是因為你決定了。
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container px-4 mx-auto max-w-3xl">
                    <Rocket className="w-16 h-16 text-[#8B7355] mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-[#5A4A4A] mb-6">
                        你的 2026，打算怎麼過？
                    </h2>
                    <p className="text-xl text-[#8E8E8E] mb-12">
                        是繼續用舊的作業系統空轉，還是換上雙引擎，<br />
                        讓對的人、對的錢、對的機會，自己流向你？
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="bg-[#D4A017] hover:bg-[#D4A017]/90 text-white font-bold px-12 py-6 text-xl rounded-full shadow-xl"
                            onClick={() => window.open(REGISTRATION_LINK_SALES, '_blank')}
                        >
                            先啟動業務力引擎 (免費)
                        </Button>
                    </div>
                    <p className="mt-6 text-sm text-[#8E8E8E]">
                        * 超級業務競爭力 限時免費報名中
                    </p>
                </div>
            </section>
        </div>
    );
}
