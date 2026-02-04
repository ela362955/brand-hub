import React from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, Heart, Shield, Anchor, Music, Check, Star, Calendar, Clock, FileText, Download, ExternalLink, ImageIcon, X } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { REGISTRATION_COURSES } from '@/lib/courseData';
import ValueStack from '@/components/ValueStack';
import { useCart } from '@/contexts/CartContext';


type ViewType = 'all' | 'awakening' | 'healing' | 'manifesting' | 'positioning';

const Products = () => {
    const { addToCart } = useCart();
    const [activeCategory, setActiveCategory] = React.useState<ViewType>('all');
    const [isEightWealthsOpen, setIsEightWealthsOpen] = React.useState(false);



    // Q1 主打：火馬年大禮包
    const fireHorseStack = {
        title: "THE STACK: 光之啟程系統",
        items: [
            { name: "2026 火馬年・如意塔與財寶船 (實體安座)", value: 9000, type: "main" as const, description: "包含 30天除障音檔 + 專屬社群，為你清理阻礙、放大願景。" },
            { name: "韋暄：30天 財富能量遠距下載", value: 3000, type: "bonus" as const, description: "每天幫你灌注能量燃料，解決「有運勢沒動力」的問題。" },
            { name: "映彤：2026 靈魂定位客製化報告", value: 4800, type: "bonus" as const, description: "講師親自解讀你的流年顯化關鍵字，非罐頭訊息。" },
            { name: "白高：豐盛頻率 24H 聽覺調頻", value: 990, type: "bonus" as const, description: "AI 生成 432Hz 環境音樂，調整空間磁場。" },
            { name: "炫聿：目標專專注力與行動指南", value: 2400, type: "bonus" as const, description: "針對你的命盤，提供客製化的專注力建議。" },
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

    React.useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            if (hash === '#awakening') {
                setActiveCategory('awakening');
            } else if (hash === '#healing') {
                setActiveCategory('healing');
            } else if (hash === '#manifesting') {
                setActiveCategory('manifesting');
            } else if (hash === '#positioning') {
                setActiveCategory('positioning');
            } else {
                setActiveCategory('all');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        handleHashChange();
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const viewContent = {
        all: {
            title: "靈域共創局",
            subtitle: "Holistic Service Ecosystem",
            desc: "我們提供從內在覺醒到外在顯化的全方位支持系統。無論你是處於探索期、轉化期還是擴張期，這裡都有適合你的靈魂燃料。",
            bg: "from-amber-50 to-white",
            accent: "amber"
        },
        awakening: {
            title: "覺醒 Awakening",
            subtitle: "喚醒潛意識的巨人",
            desc: "透過深度測驗與啟發式課程，協助妳看見慣性模式，喚醒內底沉睡已久的強大生命力。",
            bg: "from-blue-50 to-indigo-50",
            accent: "blue"
        },
        healing: {
            title: "療癒 Healing",
            subtitle: "清理靈魂的塵埃",
            desc: "使用專業靈性工具與諮詢系統，溫柔清理舊有創傷、印記與負面信念，讓身心回歸純淨流動狀態。",
            bg: "from-rose-50 to-orange-50",
            accent: "rose"
        },
        manifesting: {
            title: "顯化 Manifesting",
            subtitle: "優雅顯化生命質感",
            desc: "結合流年運勢導航與高頻能量下載，將妳的內在願景具現化，加速豐盛財富與幸福的到來。",
            bg: "from-amber-50 to-yellow-50",
            accent: "amber"
        },
        positioning: {
            title: "定位 Positioning",
            subtitle: "找到生命的甜蜜點",
            desc: "透過 1對1 深度諮詢與教練引導，校準妳的天賦與使命，在事業與人生中找到最省力且發光的位置。",
            bg: "from-emerald-50 to-teal-50",
            accent: "emerald"
        }
    };

    const current = viewContent[activeCategory];

    return (
        <Layout>
            {/* Hero Section */}
            <section className={`relative py-24 overflow-hidden bg-gradient-to-b ${current.bg}`}>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className={`inline-block px-4 py-1 rounded-full bg-${current.accent}-100 text-${current.accent}-800 text-sm font-bold mb-6 border border-${current.accent}-200`}>
                            <span className="flex items-center gap-2">
                                <Star className={`w-3 h-3 fill-${current.accent}-500 text-${current.accent}-500`} />
                                {activeCategory === 'all' ? 'Spirit Realm Co-creation Bureau' : 'Member Only Service'}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight text-slate-900">
                            {current.title}<br />
                            <span className={`text-3xl md:text-5xl text-${current.accent}-600 font-normal italic mt-2 block`}>{current.subtitle}</span>
                        </h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
                            {current.desc}
                        </p>
                    </motion.div>
                </div>

                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                    <div className={`absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-${current.accent}-200/20 rounded-full blur-[100px]`} />
                    <div className={`absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-${current.accent}-400/10 rounded-full blur-[100px]`} />
                </div>
            </section>

            {/* SERVICE MAP / PHILOSOPHY - Only show when in 'all' view or as a mini-nav */}
            <section className="py-16 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        <div className={`p-6 rounded-xl transition-all group cursor-pointer ${activeCategory === 'awakening' ? `bg-${current.accent}-100 ring-2 ring-${current.accent}-200` : 'hover:bg-amber-50'}`} onClick={() => window.location.hash = '#awakening'}>
                            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                                <Zap className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-slate-900">1. 覺醒 (Awakening)</h3>
                            <p className="text-sm text-slate-500">透過測驗與課程，喚醒內在沉睡的力量。</p>
                        </div>
                        <div className={`p-6 rounded-xl transition-all group cursor-pointer ${activeCategory === 'healing' ? `bg-${current.accent}-100 ring-2 ring-${current.accent}-200` : 'hover:bg-amber-50'}`} onClick={() => window.location.hash = '#healing'}>
                            <div className="w-16 h-16 mx-auto bg-rose-100 rounded-full flex items-center justify-center text-rose-600 mb-4 group-hover:scale-110 transition-transform">
                                <Heart className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-slate-900">2. 療癒 (Healing)</h3>
                            <p className="text-sm text-slate-500">使用靈性工具與諮詢，清理舊有創傷與印記。</p>
                        </div>
                        <div className={`p-6 rounded-xl transition-all group cursor-pointer ${activeCategory === 'manifesting' ? `bg-${current.accent}-100 ring-2 ring-${current.accent}-200` : 'hover:bg-amber-50'}`} onClick={() => window.location.hash = '#manifesting'}>
                            <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4 group-hover:scale-110 transition-transform">
                                <Sparkles className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-slate-900">3. 顯化 (Manifesting)</h3>
                            <p className="text-sm text-slate-500">結合流年運勢與能量下載，加速願願望實現。</p>
                        </div>
                        <div className={`p-6 rounded-xl transition-all group cursor-pointer ${activeCategory === 'positioning' ? `bg-${current.accent}-100 ring-2 ring-${current.accent}-200` : 'hover:bg-amber-50'}`} onClick={() => window.location.hash = '#positioning'}>
                            <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                                <Anchor className="w-8 h-8" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-slate-900">4. 定位 (Positioning)</h3>
                            <p className="text-sm text-slate-500">找到人生與事業的甜蜜點。</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* HEALING & POSITIONING - Fire Horse Package Part */}
            {(activeCategory === 'all' || activeCategory === 'healing' || activeCategory === 'positioning') && (
                <section className="py-20 relative overflow-hidden" id="fire-horse">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-slate-800">
                                {activeCategory === 'positioning' ? '專業定位與人生藍圖' : '2026 火馬年・光之啟程系統'}
                            </h2>
                            <p className="text-xl text-slate-500">
                                {activeCategory === 'positioning' ? '精確校準妳的顯化關鍵字' : '在混亂的年份中，為妳提供最強大的能量燃料'}
                            </p>
                        </div>

                        <div className="flex flex-col lg:flex-row gap-16 items-center">
                            <div className="w-full lg:w-1/2 space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight text-slate-900">
                                        {activeCategory === 'positioning' ? '不再做「無效努力」，' : '2026 火馬年，'} <br />
                                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${activeCategory === 'positioning' ? 'from-emerald-600 to-teal-500' : 'from-red-600 to-orange-500'}`}>
                                            {activeCategory === 'positioning' ? '拿回生命的主導權。' : '是一場避不開的大火。'}
                                        </span>
                                    </h2>
                                    <p className="text-lg text-slate-600 leading-relaxed">
                                        {activeCategory === 'positioning'
                                            ? "妳是否一直在努力，卻總覺得在原地踏步？那是因為妳還沒找到靈魂的「甜蜜點」。透過 2026 靈魂定位報告，我們將協助妳精確定位。"
                                            : "2026 是六十年一遇的「丙午火馬」，這股極致的火能量，不是拿水桶就能澆熄的。我們集結了 7 位老師，打造這套導航系統。"}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {(activeCategory === 'positioning' ? [
                                        { icon: <Anchor className="w-5 h-5 text-emerald-600" />, text: "靈魂顯化報告" },
                                        { icon: <Zap className="w-5 h-5 text-emerald-600" />, text: "目標行動指南" },
                                    ] : [
                                        { icon: <Shield className="w-5 h-5 text-amber-600" />, text: "如意塔除障" },
                                        { icon: <Anchor className="w-5 h-5 text-amber-600" />, text: "財寶船顯化" },
                                        { icon: <Zap className="w-5 h-5 text-amber-600" />, text: "能量每日下載" },
                                        { icon: <Sparkles className="w-5 h-5 text-amber-600" />, text: "靈魂顯化報告" },
                                    ]).map((item, i) => (
                                        <div key={i} className={`flex items-center gap-2 p-3 ${activeCategory === 'positioning' ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'} rounded-lg border hover:scale-105 transition-transform`}>
                                            {item.icon}
                                            <span className={`font-bold ${activeCategory === 'positioning' ? 'text-emerald-900' : 'text-amber-900'}`}>{item.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="w-full lg:w-1/2 relative">
                                <ValueStack
                                    title={fireHorseStack.title}
                                    items={activeCategory === 'positioning'
                                        ? fireHorseStack.items.filter(i => i.name.includes('定位') || i.name.includes('專注力'))
                                        : fireHorseStack.items}
                                    totalValue={activeCategory === 'positioning' ? 7200 : fireHorseStack.totalValue}
                                    offerPrice={activeCategory === 'positioning' ? 3980 : fireHorseStack.offerPrice}
                                    ctaText={activeCategory === 'positioning' ? "取得定位系統" : "加入購物車"}
                                    productId="fire-horse-2026"
                                    productDescription="2026 火馬年光之啟程系統"
                                    onAddToCart={(item) => addToCart({
                                        ...item,
                                        lecturerId: 'co-creation',
                                        lecturerName: '靈域共創局',
                                        type: 'product'
                                    })}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* POSITIONING - 1-on-1 Consultation Part */}
            {(activeCategory === 'positioning') && (
                <section className="py-20 bg-emerald-50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                            <div className="w-full md:w-1/3">
                                <div className="relative group">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                                    <AspectRatio ratio={3 / 4} className="bg-emerald-100 rounded-2xl overflow-hidden relative">
                                        <img
                                            src="/images/instructor_yingtong.png"
                                            alt="映彤老師"
                                            className="object-cover w-full h-full"
                                        />
                                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-emerald-900/80 to-transparent text-white">
                                            <div className="font-bold text-xl">映彤老師</div>
                                            <div className="text-sm opacity-90">靈魂定位與品牌策略導師</div>
                                        </div>
                                    </AspectRatio>
                                </div>
                            </div>
                            <div className="w-full md:w-2/3 space-y-6">
                                <div className="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-bold border border-emerald-200">
                                    1對1 深度諮詢
                                </div>
                                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
                                    校準妳的人生導航，<br />
                                    找到專屬的「生命甜蜜點」。
                                </h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    這不是一場普通的談話，而是一次深度的靈魂對標。映彤老師將結合流年運勢、能量場域與品牌邏輯，協助妳從紛亂的選項中，精確定位妳的核心競爭力。
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4 text-slate-700">
                                    <div className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-emerald-600 mt-1" />
                                        <span>靈魂核心關鍵字解讀</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-emerald-600 mt-1" />
                                        <span>12個月 顯化能量佈局</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-emerald-600 mt-1" />
                                        <span>事業/人生 策略校準</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-emerald-600 mt-1" />
                                        <span>即時能量清理與導向</span>
                                    </div>
                                </div>
                                <div className="pt-6 flex flex-col sm:flex-row gap-4">
                                    <Button className="h-14 px-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-lg shadow-xl" onClick={() => addToCart({ id: 'positioning-consultation', name: '1對1 靈魂定位深度諮詢', price: 4800, description: '映彤老師親自諮詢', lecturerId: 'yingtong', lecturerName: '映彤老師', type: 'consultation' })}>
                                        預約深度諮詢 $4,800
                                    </Button>
                                    <Button variant="outline" className="h-14 px-8 rounded-full border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                                        了解諮詢流程
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}


            {/* HEALING - SOS Kit Part */}
            {(activeCategory === 'all' || activeCategory === 'healing') && (
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-slate-800">能量急救與清理</h2>
                    </div>
                    <GlassCard className="max-w-4xl mx-auto overflow-hidden shadow-2xl border-none">
                        <div className="grid md:grid-cols-2">
                            <div className="p-10 bg-gradient-to-br from-rose-600 to-orange-600 text-white flex flex-col justify-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                                <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold w-fit mb-6 backdrop-blur-sm">
                                    <Heart className="w-4 h-4 fill-white text-white" />
                                    SOS 急救專用
                                </div>
                                <h2 className="text-3xl font-serif font-bold mb-4 relative z-10">情緒急救箱 (SOS Kit)</h2>
                                <p className="opacity-90 leading-relaxed mb-6 relative z-10 text-rose-50">
                                    當妳感到極度焦慮、迷惘時，這套像「止痛藥」一樣的能量方案將協助妳快速校準。
                                </p>
                            </div>
                            <div className="p-10 flex flex-col justify-center items-center text-center bg-white">
                                <div className="text-6xl font-serif font-bold text-rose-600 mb-4">$666</div>
                                <Button className="w-full h-12 rounded-full text-lg bg-slate-900 hover:bg-slate-800 text-white shadow-lg">
                                    領取急救包
                                </Button>
                            </div>
                        </div>
                    </GlassCard>
                </section>
            )}

            {/* MANIFESTING - Board Game & Downloads Part */}
            {(activeCategory === 'all' || activeCategory === 'manifesting') && (
                <>
                    <section className="py-20 bg-stone-50" id="manifesting-tools">
                        <div className="container mx-auto px-4">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-slate-800">聆心之聲：靈魂顯化桌遊</h2>
                            </div>
                            <div className="flex flex-col lg:flex-row gap-12 items-center">
                                <div className="w-full lg:w-1/2">
                                    <ValueStack
                                        title={boardGameStack.title}
                                        items={boardGameStack.items}
                                        totalValue={boardGameStack.totalValue}
                                        offerPrice={boardGameStack.offerPrice}
                                        ctaText="開啟顯化之旅"
                                        productId="board-game-listen"
                                        productDescription="聆心之聲桌遊豪華組"
                                        onAddToCart={(item) => addToCart({
                                            ...item,
                                            lecturerId: 'co-creation',
                                            lecturerName: '靈域共創局',
                                            type: 'product'
                                        })}
                                    />
                                </div>
                                <div className="w-full lg:w-1/2">
                                    <GlassCard className="p-8 border-slate-200 shadow-xl bg-white/80">
                                        <h3 className="text-2xl font-bold mb-6 text-slate-800 italic">「不需要背景，也能對話」</h3>
                                        <p className="text-slate-600 leading-relaxed mb-6">這是一套專為現代女性設計的靈魂翻譯機，讓妳在遊戲中優雅地清理阻礙。</p>
                                        <div className="space-y-4">
                                            <div className="flex gap-4 items-start">
                                                <Star className="w-6 h-6 text-amber-500 fill-amber-500 mt-1" />
                                                <p className="text-sm font-medium">每天 15 分鐘的自我對話，讓目標更清晰。</p>
                                            </div>
                                        </div>
                                    </GlassCard>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="py-20 bg-amber-50 relative overflow-hidden">
                        <div className="container mx-auto px-4 text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">會員專屬：顯化覺察手冊</h2>
                        </div>
                        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {/* Card 1: 自我覺察練習表 */}
                            <GlassCard className="overflow-hidden hover:shadow-xl transition-all border-amber-100 bg-white group flex flex-col">
                                <div className="relative">
                                    <AspectRatio ratio={16 / 9} className="bg-amber-50">
                                        <img src="/images/self_awareness_preview.png" alt="自我覺察練習表" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                    </AspectRatio>
                                    <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-amber-600 shadow-sm">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-bold text-lg mb-2 text-slate-900">自我覺察練習表</h3>
                                    <p className="text-sm text-slate-500 mb-4 flex-grow">深入探索內在情緒與需求，找到顯化的阻礙與動力。</p>
                                    <Button variant="outline" className="w-full text-amber-600 border-amber-200 hover:bg-amber-50 gap-2" asChild>
                                        <a href="/downloads/pdf/自我覺察練習表.pdf" download>
                                            <Download className="w-4 h-4" /> 下載 PDF 完整版
                                        </a>
                                    </Button>
                                </div>
                            </GlassCard>

                            {/* Card 2: 幸福小女人：八大擁有覺察指南 */}
                            <Dialog open={isEightWealthsOpen} onOpenChange={setIsEightWealthsOpen}>
                                <DialogTrigger asChild>
                                    <GlassCard className="overflow-hidden hover:shadow-xl transition-all border-amber-100 bg-white group flex flex-col cursor-pointer">
                                        <div className="relative">
                                            <AspectRatio ratio={16 / 9} className="bg-amber-50">
                                                <img src="/images/eight_wealth_preview.png" alt="八大擁有覺察指南" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                            </AspectRatio>
                                            <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-amber-600 shadow-sm">
                                                <Sparkles className="w-5 h-5" />
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="font-bold text-lg mb-2 text-slate-900">幸福小女人：八大擁有覺察指南</h3>
                                            <p className="text-sm text-slate-500 mb-4 flex-grow">掌握優雅顯化的生命質感，讓妳的內在磁場自然吸引外在財富。</p>
                                            <div className="flex gap-2 text-xs font-bold text-amber-600 items-center justify-center border border-amber-200 rounded-md py-2 hover:bg-amber-50 transition-colors">
                                                <FileText className="w-4 h-4" /> 點擊進入深度覺察
                                            </div>
                                        </div>
                                    </GlassCard>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden border-none bg-stone-50">
                                    <ScrollArea className="h-full max-h-[90vh]">
                                        <div className="p-8 md:p-12">
                                            <div className="text-center mb-12">
                                                <div className="inline-block px-4 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-4">
                                                    MANIFESTATION GUIDE
                                                </div>
                                                <DialogTitle className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
                                                    幸福小女人的八大擁有覺察指南
                                                </DialogTitle>
                                                <p className="text-amber-700 italic font-medium text-lg">
                                                    「當妳優雅綻放，財富將隨妳入流」
                                                </p>
                                            </div>

                                            <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100 mb-10">
                                                <p className="text-slate-600 leading-relaxed mb-6">
                                                    這份指南不僅是一套理論，而是幸福女性將內在能量轉化為外在豐盛的秘密地圖。夏瑪 (Robin Sharma) 曾說過：財富有八種型態，唯有金錢是可以量化的。
                                                </p>
                                                <div className="bg-amber-50 p-6 rounded-xl border-l-4 border-amber-400">
                                                    <h4 className="font-bold text-amber-900 mb-2">幸福女人的核心邏輯：</h4>
                                                    <p className="text-amber-800 text-sm leading-relaxed">
                                                        我們深信，只要掌握了生命質感的擁有覺察方法，所有的無形資產皆能自然地轉化為金錢。空有金錢的人，不見得能換回生命的其他色彩；但活出繽紛色彩的妳，早已具備了吸引金錢的磁場。
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="space-y-12 text-left">
                                                <section>
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">I</div>
                                                        <h3 className="text-xl font-serif font-bold text-slate-800">第一章：與自己的溫柔對話</h3>
                                                    </div>
                                                    <div className="grid md:grid-cols-3 gap-6">
                                                        {[
                                                            { title: "深度成長", content: "優雅地優化思維頻率，讓天賦自然顯露。", quote: "當妳內在的光亮了，世界就會看見妳的驚豔。" },
                                                            { title: "鑽石健康", content: "身體是承載妳所有夢想的殿堂。", quote: "愛自己，從傾聽身體的頻率開始。" },
                                                            { title: "生命體驗", content: "去冒一場美的險，妳會看見靈魂的寬度。", quote: "勇於嘗試未曾見過的風景。" }
                                                        ].map((item, idx) => (
                                                            <div key={idx} className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                                                                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                                                                <p className="text-amber-600 text-xs italic mb-2">"{item.quote}"</p>
                                                                <p className="text-slate-500 text-sm">{item.content}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </section>
                                                <section>
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">II</div>
                                                        <h3 className="text-xl font-serif font-bold text-slate-800">第二章：愛的流動與連結</h3>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-6">
                                                        {[
                                                            { title: "家庭療癒", content: "家是妳的根，根穩了，花才會開得燦爛。", quote: "帶著覺知去療癒與原生家庭的關係。" },
                                                            { title: "能量社群", content: "和閃閃發光的人在一起，妳也會成為光。", quote: "選擇那些能滋養妳的連結。" }
                                                        ].map((item, idx) => (
                                                            <div key={idx} className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                                                                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                                                                <p className="text-amber-600 text-xs italic mb-2">"{item.quote}"</p>
                                                                <p className="text-slate-500 text-sm">{item.content}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </section>
                                                <section>
                                                    <div className="flex items-center gap-3 mb-6">
                                                        <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">III</div>
                                                        <h3 className="text-xl font-serif font-bold text-slate-800">第三章：金錢使命的共舞</h3>
                                                    </div>
                                                    <div className="grid md:grid-cols-3 gap-6">
                                                        {[
                                                            { title: "豐盛金錢", content: "金錢是愛，是支撐妳選擇權的溫柔能量。", quote: "學習與金錢和平共處。" },
                                                            { title: "使命技能", content: "妳的專長，是宇宙送給世界的禮物。", quote: "不斷磨練實現使命的專業。" },
                                                            { title: "利他服務", content: "用妳的使命去解決問題，財富自然會尾隨。", quote: "最好的富有是在幫助他人。" }
                                                        ].map((item, idx) => (
                                                            <div key={idx} className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
                                                                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                                                                <p className="text-amber-600 text-xs italic mb-2">"{item.quote}"</p>
                                                                <p className="text-slate-500 text-sm">{item.content}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </section>
                                            </div>

                                            <div className="mt-16 p-8 bg-slate-900 text-white rounded-2xl text-center relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl" />
                                                <h4 className="text-xl font-bold mb-4 relative z-10">給幸福小女人的擁有覺察建議</h4>
                                                <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10">
                                                    親愛的，別把這當成清單。現在，閉上眼，感受這八種維度中，哪一個正對妳發出低語？
                                                </p>
                                                <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                                                    <Button className="bg-amber-500 hover:bg-amber-600 text-white rounded-full px-8" asChild>
                                                        <a href="/downloads/pdf/八大財富盤點清單.pdf" download>
                                                            下載完整 PDF 指南
                                                        </a>
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </ScrollArea>
                                </DialogContent>
                            </Dialog>

                            {/* Card 3: 情緒能量校準圖 */}
                            <GlassCard className="overflow-hidden hover:shadow-xl transition-all border-amber-100 bg-white group flex flex-col">
                                <div className="relative">
                                    <AspectRatio ratio={16 / 9} className="bg-amber-50">
                                        <img src="/images/emotion_energy_preview.png" alt="情緒能量校準圖" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                    </AspectRatio>
                                    <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-amber-600 shadow-sm">
                                        <Anchor className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-bold text-lg mb-2 text-slate-900">情緒能量校準圖</h3>
                                    <p className="text-sm text-slate-500 mb-4 flex-grow">識別當下情緒頻率，快速調整回歸顯化順流。</p>
                                    <Button variant="outline" className="w-full text-amber-600 border-amber-200 hover:bg-amber-50 gap-2" asChild>
                                        <a href="/downloads/pdf/情緒能量校準圖.pdf" download>
                                            <Download className="w-4 h-4" /> 下載 PDF 完整版
                                        </a>
                                    </Button>
                                </div>
                            </GlassCard>

                            {/* Card 4: 無痛成長秘籍 */}
                            <GlassCard className="overflow-hidden hover:shadow-xl transition-all border-amber-100 bg-white group flex flex-col">
                                <div className="relative">
                                    <AspectRatio ratio={16 / 9} className="bg-amber-50">
                                        <img src="/images/canva_preview.png" alt="專屬顯化圖卡" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                    </AspectRatio>
                                    <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-amber-600 shadow-sm">
                                        <Star className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-bold text-lg mb-2 text-slate-900">《無痛成長秘籍》願景導覽</h3>
                                    <p className="text-sm text-slate-500 mb-4 flex-grow">結合祈禱文與里程碑，精確定位核心能力。</p>
                                    <Button variant="ghost" className="w-full text-amber-600 hover:text-amber-700 hover:bg-amber-50 gap-2" asChild>
                                        <a href="https://www.canva.com/design/DAGEa_asp1I/Ws_icrZ1A9AP_UR1L6bTaA/view?mode=preview" target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="w-4 h-4" /> 開起 Canva 導航
                                        </a>
                                    </Button>
                                </div>
                            </GlassCard>
                        </div>
                    </section>
                </>
            )}

            {/* AWAKENING - Courses Part */}
            {(activeCategory === 'all' || activeCategory === 'awakening') && (
                <section className="py-20 bg-slate-50" id="courses">
                    <div className="container mx-auto px-4 text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">啟發式課程與覺醒活動</h2>
                    </div>
                    <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {REGISTRATION_COURSES.map((course) => (
                            <GlassCard key={course.id} className="h-full flex flex-col p-6 hover:shadow-xl transition-all duration-300 border-none bg-white">
                                <div className={`rounded-xl p-4 mb-4 ${course.imageColor}`}>
                                    <h3 className="font-bold text-lg leading-tight mb-2">{course.title}</h3>
                                    <div className="text-sm opacity-90">{course.instructor}</div>
                                </div>
                                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div className="text-amber-600 font-bold text-xl">${course.price.toLocaleString()}</div>
                                    <Button variant="outline" className="rounded-full" onClick={() => addToCart({
                                        id: course.id,
                                        name: course.title,
                                        price: course.price,
                                        description: course.instructor,
                                        lecturerId: course.instructorId || 'rouan',
                                        lecturerName: course.instructor || '歐陽柔安',
                                        type: 'course'
                                    })}>
                                        立即參加
                                    </Button>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </section>
            )}
            {/* Booking Modal removed */}
        </Layout>
    );
};

export default Products;
