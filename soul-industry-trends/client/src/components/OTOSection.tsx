import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Gift, ArrowRight, BookOpen } from "lucide-react";
import { useLocation } from "wouter";

interface OTOSectionProps {
    roleName: string;
}

export const OTOSection: React.FC<OTOSectionProps> = ({ roleName }) => {
    const [, setLocation] = useLocation();

    // No timer needed for a free course usually, but could keep it for urgency "Limited Free Access"
    // Let's keep it simple and inviting.

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-4xl mx-auto my-12"
        >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 shadow-2xl border border-emerald-500/30">
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/20 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>

                <CardContent className="relative p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">

                    {/* Left: Content */}
                    <div className="flex-1 text-center md:text-left space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 text-sm font-bold animate-pulse">
                            <Gift className="w-4 h-4" />
                            限時免費領取
                        </div>

                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
                            下一步：<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300">印記溯源之旅 (Day 2)</span>
                        </h2>

                        <p className="text-emerald-100/80 text-lg leading-relaxed">
                            您已知曉您的<strong>「{roleName}」</strong>原型。但您知道是什麼「印記」塑造了它嗎？<br />
                            我們已為您準備了 3 天的深度體驗課程，帶您找出並轉化身體裡的細胞記憶。
                        </p>

                        <ul className="space-y-2 text-left md:ml-0 inline-block text-emerald-50">
                            <li className="flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-emerald-400" />
                                <span>Day 1: 診斷受傷的籃子 (已完成)</span>
                            </li>
                            <li className="flex items-center gap-2 font-bold text-white">
                                <ArrowRight className="w-4 h-4 text-yellow-400 animate-pulse" />
                                <span>Day 2: 建立疼痛履歷表 (解鎖)</span>
                            </li>
                            <li className="flex items-center gap-2 opacity-60">
                                <Clock className="w-4 h-4" />
                                <span>Day 3: 下載新版本劇本 (鎖定)</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right: CTA Card */}
                    <div className="w-full md:w-80 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 flex flex-col items-center text-center">
                        <div className="text-sm text-emerald-200 mb-1">價值 $1,680 (本頁限定免費)</div>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-4xl font-bold text-white">Free</span>
                            <span className="text-lg text-white/50 line-through">$47</span>
                        </div>

                        <Button
                            className="w-full h-12 text-lg font-bold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/20 transform transition-all hover:scale-105"
                            onClick={() => {
                                setLocation('/courses/mini-001');
                                window.scrollTo(0, 0);
                            }}
                        >
                            開始 Day 2 練習
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>

                        <p className="text-xs text-white/40 mt-4">
                            無需信用卡。<br />直接開始體驗。
                        </p>
                    </div>

                </CardContent>
            </div>
        </motion.div>
    );
};
