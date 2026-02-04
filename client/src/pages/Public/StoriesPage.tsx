import React, { useState } from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Search, Tag, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

// Mock Data for "26 Stories"
const STORIES = [
    {
        id: 1,
        title: "EP01: 從破碎到重生，我的靈魂覺醒之路",
        excerpt: "如果那年沒有跌到谷底，我永遠不會看見光。這是我與原始靈相遇的起點。",
        author: "映彤 Fay",
        category: "創辦人故事",
        date: "2026.01.01",
        imageColor: "bg-rose-100",
        tags: ["覺醒", "個人成長"]
    },
    {
        id: 2,
        title: "EP02: 孩子的情緒，是送給父母的禮物",
        excerpt: "面對孩子的崩潰，我們往往只想逃離或制止。但如果，那是一封求救信呢？",
        author: "映彤 Fay",
        category: "親子教育",
        date: "2026.01.08",
        imageColor: "bg-amber-100",
        tags: ["親子", "情緒療癒"]
    },
    {
        id: 3,
        title: "EP03: 給在婚姻中感到孤獨的妳",
        excerpt: "為什麼明明兩個人在一起，卻比一個人更寂寞？",
        author: "映彤 Fay",
        category: "親密關係",
        date: "2026.01.15",
        imageColor: "bg-violet-100",
        tags: ["婚姻", "溝通"]
    },
    {
        id: 4,
        title: "EP04: 金錢是能量，妳與金錢的關係如何？",
        excerpt: "一直努力賺錢卻留不住？或許該檢查的不是帳本，而是妳的豐盛意識。",
        author: "映彤 Fay",
        category: "財富豐盛",
        date: "2026.01.22",
        imageColor: "bg-emerald-100",
        tags: ["金錢", "顯化"]
    },
    // Add more placeholders to simulate list
    { id: 5, title: "EP05: 什麼是原始靈？", author: "映彤 Fay", category: "系統介紹", date: "2026.01.29", imageColor: "bg-sky-100", tags: ["靈魂科普"] },
    { id: 6, title: "EP06: 如何使用《聆心之聲》圖卡？", author: "映彤 Fay", category: "工具教學", date: "2026.02.05", imageColor: "bg-slate-100", tags: ["工具"] },
];

const CATEGORIES = ["全部", "創辦人故事", "親子教育", "親密關係", "財富豐盛", "系統介紹", "工具教學"];

const StoriesPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("全部");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredStories = STORIES.filter(story =>
        (selectedCategory === "全部" || story.category === selectedCategory) &&
        (story.title.includes(searchQuery) || story.excerpt?.includes(searchQuery))
    );

    return (
        <Layout>
            {/* Hero */}
            <section className="bg-slate-900 text-white pt-32 pb-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">26 個靈魂故事</h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            這裡沒有大道理，只有真實的生命紀錄。<br />
                            每一個故事，都可能是一把解開妳心中枷鎖的鑰匙。
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter & Search */}
            <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm">
                <div className="container mx-auto px-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat
                                        ? "bg-slate-900 text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="搜尋故事..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400"
                        />
                    </div>
                </div>
            </section>

            {/* Grid */}
            <section className="py-12 bg-[#F8FAFC]">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredStories.map((story) => (
                            <Link key={story.id} href={`/stories/${story.id}`}>
                                <GlassCard hoverEffect className="h-full flex flex-col overflow-hidden group cursor-pointer border-0 bg-white shadow-sm hover:shadow-xl">
                                    <div className={`h-48 ${story.imageColor} flex items-center justify-center text-slate-400/50 text-6xl font-serif`}>
                                        EP{story.id}
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex gap-2 mb-3">
                                            {story.tags?.map(tag => (
                                                <span key={tag} className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">#{tag}</span>
                                            ))}
                                        </div>
                                        <h3 className="text-xl font-serif font-bold text-slate-800 mb-3 group-hover:text-amber-600 transition-colors">
                                            {story.title}
                                        </h3>
                                        {story.excerpt && (
                                            <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
                                                {story.excerpt}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-100 pt-4 mt-auto">
                                            <div className="flex items-center gap-2">
                                                <User className="w-3 h-3" /> {story.author}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-3 h-3" /> {story.date}
                                            </div>
                                        </div>
                                    </div>
                                </GlassCard>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default StoriesPage;
