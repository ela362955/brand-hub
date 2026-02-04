import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    Play,
    Sparkles,
    Target,
    Users,
    CheckCircle2,
    ArrowRight,
    Star
} from "lucide-react";
import { useTranslation } from 'react-i18next';

// 課程報名連結：每次開課可直接修改此處 URL
const REGISTRATION_LINK = 'https://ai.howteach.com.tw/sora2-8545';

export default function Sora2Landing() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-[#F6F4EF]">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#CBD9FC]/20 to-transparent" />

                <div className="container px-4 mx-auto relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#CBD9FC]/30 text-[#5A4A4A] mb-8 animate-fade-in">
                            <Sparkles className="w-4 h-4 text-[#F8C1BF]" />
                            <span className="text-sm font-medium tracking-wide">2026 AI 影音革命已經開始</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-[#5A4A4A] mb-6 leading-tight tracking-tight">
                            只要一句話，<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F8C1BF] to-[#E6D3A3]">3分鐘內</span><br />
                            讓你的靈性故事變成電影
                        </h1>

                        <p className="text-xl md:text-2xl text-[#8E8E8E] mb-12 max-w-2xl mx-auto leading-relaxed">
                            以前我們是學剪輯的勞工，<br />
                            現在，AI 方案讓你成為指揮 AI 的大導演。<br />
                            <span className="font-semibold text-[#5A4A4A]">而你的靈魂，就是這部電影的主角。</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Button
                                size="lg"
                                className="bg-[#F8C1BF] hover:bg-[#F8C1BF]/90 text-[#5A4A4A] font-bold px-8 py-6 text-lg rounded-full shadow-lg shadow-[#F8C1BF]/20 transition-all hover:scale-105"
                                onClick={() => window.open(REGISTRATION_LINK, '_blank')}
                            >
                                立即搶佔席位 <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Yingtong's Story Section (The "Takeaway" Part) */}
            <section className="py-24 bg-white relative">
                <div className="container px-4 mx-auto">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="w-full md:w-1/3 text-center">
                                <div className="relative w-48 h-48 mx-auto mb-6">
                                    <div className="absolute inset-0 bg-[#E6D3A3]/30 rounded-full animate-pulse-slow"></div>
                                    <img
                                        src="/images/yingtong-profile.jpg"
                                        alt="映彤"
                                        className="w-full h-full object-cover rounded-full border-4 border-white shadow-xl relative z-10"
                                        onError={(e) => {
                                            // Fallback if image doesn't exist yet
                                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop";
                                        }}
                                    />
                                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full shadow-md z-20 whitespace-nowrap">
                                        <span className="text-sm font-bold text-[#5A4A4A]">映彤 Yingtong</span>
                                    </div>
                                </div>
                                <p className="text-[#8E8E8E] text-sm italic">靈域共創局創辦人</p>
                            </div>

                            <div className="w-full md:w-2/3">
                                <h2 className="text-3xl font-bold text-[#5A4A4A] mb-6">
                                    「這就是我要的！」<br />
                                    <span className="text-[#F8C1BF]">一個真正懂你的 AI</span>
                                </h2>

                                <div className="space-y-6 text-lg text-[#5A4A4A]/80 leading-relaxed">
                                    <p>
                                        老實說，我以前常覺得自己「輸給 AI」。
                                        我覺得指令已經下得很清楚了，但它生成出來的東西，常讓我傻眼：「哇...這是什麼？」
                                    </p>
                                    <p className="font-medium text-[#5A4A4A] border-l-4 border-[#CBD9FC] pl-4">
                                        直到遇見 AI 方案，一切都變了。它像是一個突然「開竅」的合作夥伴。
                                    </p>
                                    <p>
                                        記得有次我要做一支關於活動的影片，我只給了它一個簡單的概念：「我想要一個沙灘場景，大家聚在一起。」
                                        我沒有告訴它怎麼分鏡、怎麼切換。
                                    </p>
                                    <p>
                                        結果它自動生成了我要的畫面——一下是家人的溫馨、一下是夥伴的熱情、一下是大家一起進場的感動。
                                        <span className="bg-[#E6D3A3]/30 px-1">它自己「腦補」出了那些我心裡有、但沒說出口的畫面。</span>
                                    </p>
                                    <p>
                                        那一刻我懂了：<br />
                                        <strong>我們不需要再當剪輯師，AI 方案讓我們每個人都成了能翹著腳、動張嘴的大導演。</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Course Value Stacks */}
            <section className="py-24 bg-[#F6F4EF]">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-[#5A4A4A] mb-4">AI 影音革命獨家鉅獻</h2>
                        <p className="text-[#8E8E8E]">這不是一堂技術課，這是一堂「讓靈感變現」的實戰課</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                icon: <Play className="w-8 h-8 text-[#F8C1BF]" />,
                                title: "影片更聰明、更逼真",
                                desc: "不再是假假的動畫。AI 方案能理解光影、鏡頭語言，拍出電影級質感。"
                            },
                            {
                                icon: <Users className="w-8 h-8 text-[#CBD9FC]" />,
                                title: "你可以「客串」任何影片",
                                desc: "看到喜歡的畫面？一鍵換上你的臉或聲音，讓每支爆款影片都成為你的分身。"
                            },
                            {
                                icon: <Target className="w-8 h-8 text-[#E6D3A3]" />,
                                title: "AI 界的 TikTok",
                                desc: "內建發布平台，自動配樂、上字幕。真正做到「說一句話，就能拍一部片」。"
                            }
                        ].map((item, i) => (
                            <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white/50 backdrop-blur">
                                <CardContent className="p-8 text-center h-full flex flex-col items-center">
                                    <div className="bg-white p-4 rounded-full shadow-sm mb-6">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#5A4A4A] mb-3">{item.title}</h3>
                                    <p className="text-[#8E8E8E] leading-relaxed">{item.desc}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white">
                <div className="container px-4 mx-auto text-center">
                    <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#CBD9FC]/20 to-[#F8C1BF]/20 p-12 rounded-3xl">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-[#5A4A4A] mb-4">錯過這次，你可能要等下一輪紅利</h2>
                            <p className="text-lg text-[#8E8E8E] mb-8">
                                這堂課適合：想讓品牌出圈的創作者、想自動生成素材的業務、想快速招生講師
                            </p>

                            <div className="flex flex-col gap-4 max-w-md mx-auto mb-8">
                                {[
                                    "一鍵生成品牌故事與形象短片",
                                    "破解跨區設定與上架流程",
                                    "打造專屬品牌視覺與爆款內容"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-center gap-3 text-left">
                                        <CheckCircle2 className="w-5 h-5 text-[#E6D3A3] flex-shrink-0" />
                                        <span className="text-[#5A4A4A]">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-full sm:w-auto bg-[#F8C1BF] hover:bg-[#F8C1BF]/90 text-[#5A4A4A] font-bold px-12 py-6 text-xl rounded-full shadow-xl animate-bounce-slow"
                            onClick={() => window.open(REGISTRATION_LINK, '_blank')}
                        >
                            立即搶佔席位
                        </Button>
                        <p className="mt-4 text-sm text-[#8E8E8E]">官方認證課程</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
