import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const LECTURERS = [
    {
        id: "ela", // 映彤
        name: "映彤 Daphne Liu",
        title: "原始靈覺醒導師",
        role: "Original Soul",
        expertise: ["原始靈探索", "靈魂測驗", "覺察引導"],
        imageColor: "bg-gradient-to-br from-rose-100 to-pink-200",
        bio: "讓靈魂被看見，讓幸福真正落地。以「原始靈探索系統」協助妳找回原廠設定。",
        link: "/creators/ela"
    },
    {
        id: "wei-ge", // 崴哥
        name: "崴哥",
        title: "語斷師",
        role: "Structure & Energy",
        expertise: ["命理結構", "風水校準", "能量整合"],
        imageColor: "bg-gradient-to-br from-indigo-900 to-slate-900",
        bio: "不是幫你算命，而是幫你把人生調回正軌。整合八字、紫微與身體能量。",
        link: "#"
    },
    {
        id: "bai-gao", // 白高
        name: "白高",
        title: "企業整合導師",
        role: "Communication",
        expertise: ["幸福溝通", "演講表達", "企業與團隊"],
        imageColor: "bg-gradient-to-br from-pink-50 to-pink-200",
        bio: "讓語言成為連結，而不是距離。透過表達重建自我價值與影響力。",
        link: "#"
    },
    {
        id: "yu-zhen", // 語蓁
        name: "語蓁",
        title: "照顧與家庭陪伴導師",
        role: "Care & Support",
        expertise: ["家庭陪伴", "長照支持", "情緒陪談"],
        imageColor: "bg-gradient-to-br from-emerald-100 to-teal-200",
        bio: "溫柔不是退讓，而是一種深層的力量。陪伴照顧者找回生活的平衡。",
        link: "#"
    },
    {
        id: "xuan-yu", // 炫聿
        name: "炫聿",
        title: "專注力引導者",
        role: "Growth & Action",
        expertise: ["成長陪跑", "專注力重建", "行動力引導"],
        imageColor: "bg-gradient-to-br from-amber-100 to-orange-200",
        bio: "即使不完美，也能活出力量。陪伴媽媽們從挫折中長出行動的翅膀。",
        link: "#"
    },
    {
        id: "wei-xuan", // 韋暄
        name: "韋暄",
        title: "頻率校準導師",
        role: "Frequency",
        expertise: ["能量清理", "頻率校準", "數字能量"],
        imageColor: "bg-gradient-to-br from-violet-100 to-purple-200",
        bio: "不是補能量，而是讓頻率回到對的位置。溫和穩定的能量校準服務。",
        link: "#"
    },
    {
        id: "ou-yang", // 歐陽柔安
        name: "歐陽柔安",
        title: "光頻引導者",
        role: "Music & Light",
        expertise: ["音樂療癒", "成就感重建", "光頻引導"],
        imageColor: "bg-gradient-to-br from-gray-800 to-black",
        bio: "用音樂，讓靈魂記起自己是誰。找回來自真實共鳴的成就感。",
        link: "#"
    }
];

const LecturerDirectory = () => {
    return (
        <Layout>
            <section className="pt-32 pb-12 bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                    >
                        共創導師團隊
                    </motion.h1>
                    <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg font-light">
                        靈域共創局，是七道生命之光彼此共振的場域。<br />
                        我們不提供標準答案，而是陪你找到屬於自己的節奏。
                    </p>
                </div>
            </section>

            <section className="py-8 border-b border-border bg-background sticky top-[72px] z-20 shadow-sm">
                <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex gap-2 text-sm text-muted-foreground font-medium overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                        <span>篩選：</span>
                        {["全部", "天賦", "商業", "療癒", "表達", "照顧"].map(filter => (
                            <button key={filter} className="hover:text-primary transition-colors whitespace-nowrap px-2 py-0.5 rounded hover:bg-muted">
                                {filter}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="搜尋導師姓名或專長..."
                            className="bg-muted border border-border rounded-full px-4 py-2 pl-10 text-sm w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                </div>
            </section>

            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {LECTURERS.map((lecturer) => (
                            <Link key={lecturer.id} href={lecturer.link !== '#' ? lecturer.link : `/lecturers`}>
                                <div className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer border border-border flex flex-col h-full relative top-0 hover:-top-2">
                                    <div className={`aspect-square ${lecturer.imageColor} relative overflow-hidden flex items-end justify-center`}>
                                        {/* Placeholder Avatar if no image */}
                                        <div className="text-9xl opacity-20 font-serif text-primary/40 mb-4 mix-blend-multiply">
                                            {lecturer.name[0]}
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                            <span className="text-white font-bold text-sm tracking-widest uppercase">查看個人檔案</span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">{lecturer.role}</div>
                                        <h3 className="text-xl font-serif font-bold text-card-foreground mb-1">{lecturer.name}</h3>
                                        <div className="text-sm font-medium text-muted-foreground mb-4">{lecturer.title}</div>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {lecturer.expertise.map(tag => (
                                                <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-muted rounded text-primary/70">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1 border-t border-border pt-4">
                                            {lecturer.bio}
                                        </p>

                                        {lecturer.link !== '#' && (
                                            <div className="text-right text-primary font-bold text-sm flex items-center justify-end gap-1 group-hover:gap-2 transition-all mt-auto">
                                                進入個人主頁 <ArrowRight className="w-4 h-4" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default LecturerDirectory;
