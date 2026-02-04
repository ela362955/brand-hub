import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Star, Heart, Shield, Zap, Flame, Wind, Eye, Crown, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EnergyReportModalProps {
    isOpen: boolean;
    onClose: () => void;
    roseGoldNumber: number;
    silverNumber: number;
}

// 完整的能量解析內容
const ENERGY_DETAILS: Record<string, {
    title: string;
    icon: React.ReactNode;
    rose: { headline: string; description: string };
    silver: { headline: string; description: string };
    guidance: string;
}> = {
    '1': {
        title: '自信與開創',
        icon: <Crown className="w-6 h-6" />,
        rose: {
            headline: '領導與開創',
            description: '你天生具備領導者的氣場，自信、獨立、勇於開創。你是那種「說到做到」的人，行動力超群，總是走在人群前面開闘道路。'
        },
        silver: {
            headline: '自信與領導補足',
            description: '你可能在某些時刻感到猶豫不決，或對自己的能力產生懷疑。銀幣1號能幫助你重拾決斷力，找回內在的自信與行動力。'
        },
        guidance: '先穩住自信的根基，才能帶領他人走得更遠。'
    },
    '2': {
        title: '協調與連結',
        icon: <Heart className="w-6 h-6" />,
        rose: {
            headline: '關係與合作',
            description: '你是天生的調和者，善於平衡各方關係，情感細膩，總能理解他人的需求。你的存在讓人感到溫暖與被理解。'
        },
        silver: {
            headline: '人際與合作補足',
            description: '你可能正經歷人際關係的緊張或溝通障礙。銀幣2號能協助你修復與他人的連結，重新建立情緒的平衡。'
        },
        guidance: '關係是人生的鏡子，修復它就是修復自己。'
    },
    '3': {
        title: '創意與表達',
        icon: <Star className="w-6 h-6" />,
        rose: {
            headline: '表達與創造',
            description: '你擁有豐富的創意與表達能力，天生具備藝術家的靈魂。你的魅力在於能將內心的想法化為觸動人心的作品或言語。'
        },
        silver: {
            headline: '表達與創造補足',
            description: '你可能有許多想法卻不敢說出口，或對自己的表達缺乏信心。銀幣3號能突破這道限制，讓你的聲音被世界聽見。'
        },
        guidance: '創意是靈魂的語言，勇敢表達就是活出自己。'
    },
    '4': {
        title: '穩定與秩序',
        icon: <Shield className="w-6 h-6" />,
        rose: {
            headline: '穩定與基礎',
            description: '你是踏實的建造者，重視安全感與秩序。你有耐心、有毅力，能一步步將目標化為現實，是團隊中最可靠的存在。'
        },
        silver: {
            headline: '穩定與安全補足',
            description: '你可能正感到焦慮、漂浮，缺乏穩固的根基。銀幣4號能修補這份不安，讓你重新找到內心的踏實感。'
        },
        guidance: '地基穩了，高樓才建得起來。'
    },
    '5': {
        title: '自由與冒險',
        icon: <Wind className="w-6 h-6" />,
        rose: {
            headline: '自由與變化',
            description: '你是天生的冒險家，熱愛自由、擁抱變化。你的彈性與適應力讓你能在任何環境中找到出路，人生對你來說是一場精彩的探險。'
        },
        silver: {
            headline: '自由與突破補足',
            description: '你可能被困在舒適圈裡太久，渴望改變卻踏不出那一步。銀幣5號能啟動你的人生變化，重新找回冒險的勇氣。'
        },
        guidance: '改變是唯一不變的事，擁抱它，你就自由了。'
    },
    '6': {
        title: '愛與責任',
        icon: <Heart className="w-6 h-6" />,
        rose: {
            headline: '愛與責任',
            description: '你是家庭與關係的守護者，天生具備照顧他人的本能。你的愛是無私的，總是把他人的需求放在自己之前。'
        },
        silver: {
            headline: '關係與責任補足',
            description: '你可能正承受過多的責任，或在親密關係中感到匱乏。銀幣6號能重新平衡你的付出與接受，修復內心的愛的失衡。'
        },
        guidance: '愛自己，才有能量愛別人。'
    },
    '7': {
        title: '智慧與真理',
        icon: <Eye className="w-6 h-6" />,
        rose: {
            headline: '智慧與內在',
            description: '你是天生的求知者，對生命的意義有深刻的探索慾。你的直覺敏銳，總能看穿事物的本質，是靈性成長的先行者。'
        },
        silver: {
            headline: '直覺與靈性補足',
            description: '你可能感到與內在聲音斷了連結，失去了方向感。銀幣7號能強化你的直覺與洞察力，重新接通內心的智慧。'
        },
        guidance: '答案一直在你心裡，只是需要安靜下來聽見它。'
    },
    '8': {
        title: '豐盛與權力',
        icon: <Crown className="w-6 h-6" />,
        rose: {
            headline: '事業與財富',
            description: '你是天生的顯化者，擁有將願望化為現實的能力。權力、資源、成就對你來說不是夢想，而是必然的結果。'
        },
        silver: {
            headline: '財富與事業補足',
            description: '你可能正感到金錢流動受阻，或事業企圖心不足。銀幣8號能重新啟動你的豐盛能量，讓財富開始流向你。'
        },
        guidance: '豐盛是你的本質，只需要移除阻礙它的信念。'
    },
    '9': {
        title: '慈悲與圓滿',
        icon: <Sun className="w-6 h-6" />,
        rose: {
            headline: '完成與奉獻',
            description: '你是舊循環的完成者，擁有整合與利他的使命。你的智慧來自於經歷，你的存在能為他人帶來療癒與啟發。'
        },
        silver: {
            headline: '使命與完成補足',
            description: '你可能正停在某個未完成的課題上，無法向前走。銀幣9號能協助你放下過去，整合經驗，進入人生新循環。'
        },
        guidance: '放下才是最大的力量，結束是為了更好的開始。'
    }
};

const EnergyReportModal: React.FC<EnergyReportModalProps> = ({
    isOpen,
    onClose,
    roseGoldNumber,
    silverNumber
}) => {
    const roseData = ENERGY_DETAILS[roseGoldNumber.toString()];
    const silverData = ENERGY_DETAILS[silverNumber.toString()];

    if (!roseData || !silverData) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-slate-900/90 backdrop-blur p-6 border-b border-white/10 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <Sparkles className="w-6 h-6 text-amber-400" />
                                <h2 className="text-xl font-serif font-bold text-white">孠杺豫・個人能量報告</h2>
                            </div>
                            <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6 space-y-8 text-white">
                            {/* Rose Gold Section */}
                            <section>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F4C430] to-[#B8860B] flex items-center justify-center shadow-lg border-2 border-[#FFD700] text-3xl font-serif font-bold">
                                        {roseGoldNumber}
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded uppercase tracking-wider">Rose Gold</span>
                                        <h3 className="text-2xl font-serif font-bold mt-1">{roseData.title}</h3>
                                        <p className="text-sm text-amber-200">先天主能量 ─ {roseData.rose.headline}</p>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-xl p-5 border border-amber-500/20">
                                    <p className="text-sm text-slate-200 leading-relaxed">
                                        {roseData.rose.description}
                                    </p>
                                    <p className="text-xs text-amber-400 mt-4 italic">
                                        「{roseData.guidance}」
                                    </p>
                                </div>
                            </section>

                            {/* Silver Section */}
                            <section>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center shadow-lg border-2 border-slate-200 text-3xl font-serif font-bold">
                                        {silverNumber}
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold bg-slate-500/20 text-slate-300 px-2 py-0.5 rounded uppercase tracking-wider">Silver</span>
                                        <h3 className="text-2xl font-serif font-bold mt-1">{silverData.title}</h3>
                                        <p className="text-sm text-slate-300">補足能量 ─ {silverData.silver.headline}</p>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-xl p-5 border border-slate-400/20">
                                    <p className="text-sm text-slate-200 leading-relaxed">
                                        {silverData.silver.description}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-4 italic">
                                        「{silverData.guidance}」
                                    </p>
                                </div>
                            </section>

                            {/* Guidance Section */}
                            <section className="bg-gradient-to-r from-amber-500/10 to-slate-500/10 rounded-xl p-5 border border-white/10">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-amber-500/20 rounded-full">
                                        <Sparkles className="w-4 h-4 text-amber-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white mb-2">孠杺豫・人生基底引導</p>
                                        <p className="text-sm text-slate-300 leading-relaxed">
                                            建議您先配戴 <span className="text-white font-bold">銀幣 {silverNumber} 號</span> 穩住人生基底，補足 <span className="text-white">{silverData.title}</span> 的能量缺口。
                                            待基底穩固後，再以 <span className="text-amber-400 font-bold">玫瑰金 {roseGoldNumber} 號</span> 放大您的 <span className="text-amber-300">{roseData.title}</span> 天賦，讓人生向前推進。
                                        </p>
                                        <p className="text-xs text-slate-500 mt-4">
                                            孠杺豫不是替你走人生，而是幫你把地基補穩，路才走得遠。
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* CTA */}
                            <div className="flex justify-center pt-4">
                                <Button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-6 rounded-full text-lg shadow-lg">
                                    <Sparkles className="w-5 h-5 mr-2" /> 前往購買能量幣
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default EnergyReportModal;
