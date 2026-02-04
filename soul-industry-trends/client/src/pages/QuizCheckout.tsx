import React from 'react';
import { useLocation } from 'wouter';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Check, Star, Zap } from 'lucide-react';

const QuizCheckout = () => {
    const [, setLocation] = useLocation();
    const { addToCart } = useCart();

    const features = [
        "五大元素能量詳細分析",
        "靈魂原型深度解讀",
        "個人化成長建議與職涯指引",
        "專屬靈魂急救藥方 (30天份)",
        "多維度雷達圖報告下載"
    ];

    const handleCheckout = () => {
        // Add to cart and redirect
        addToCart({
            id: 'soul-report-basic',
            name: '靈魂根源多維度測驗',
            price: 880,
            description: '完整版報告 + 30天急救藥方'
        });
        setLocation('/cart');
    };

    return (
        <Layout>
            <div className="min-h-screen bg-[#fffdf5] pt-20">
                <div className="container mx-auto px-4 py-16">

                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">

                        {/* Left Column: Value Proposition */}
                        <div className="flex-1 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/50 border border-amber-200 text-amber-800 text-xs font-bold tracking-widest uppercase">
                                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                                Premium Access
                            </div>

                            <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 leading-tight">
                                解鎖您的 <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-600">靈魂多維度報告</span>
                            </h1>

                            <p className="text-lg text-slate-600 leading-relaxed font-light">
                                這不僅僅是一個測驗，這是一次深度的靈魂體檢。透過 45 道精準校準的問題，
                                我們將為您揭示潛藏在意識底層的能量運作模式。
                            </p>

                            <div className="space-y-4 pt-4">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-4 text-slate-700">
                                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                            {/* Satisfaction Guarantee removed as requested */}
                        </div>

                        {/* Right Column: Order Summary / Cart */}
                        <div className="w-full md:w-[420px]">
                            <div className="relative group">
                                <div className="relative bg-white rounded-3xl p-8 border border-amber-100 shadow-xl overflow-hidden">

                                    {/* Header */}
                                    <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
                                        <h3 className="font-serif font-bold text-slate-900 text-lg">訂單摘要 (Order Summary)</h3>
                                        <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2 py-1 rounded">1 Item</span>
                                    </div>

                                    {/* Cart Items */}
                                    <div className="space-y-4 mb-8">
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                                                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-slate-800 text-sm">靈魂根源多維度測驗</h4>
                                                <p className="text-xs text-slate-500 mt-1">完整版報告 + 30天急救藥方</p>
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-xs text-slate-400">Qty: 1</span>
                                                    <span className="font-bold text-slate-800">NT$ 880</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="h-px w-full bg-slate-100 mb-6"></div>

                                    {/* Totals */}
                                    <div className="space-y-2 mb-8">
                                        <div className="flex justify-between text-sm text-slate-500">
                                            <span>小計 (Subtotal)</span>
                                            <span>NT$ 880</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold text-slate-900 pt-4 border-t border-slate-100 mt-4">
                                            <span>總計 (Total)</span>
                                            <span>NT$ 880</span>
                                        </div>
                                    </div>

                                    <Button
                                        onClick={handleCheckout}
                                        className="w-full py-6 text-lg bg-slate-900 hover:bg-amber-600 text-white rounded-xl shadow-lg transition-all duration-300 flex justify-between items-center px-6"
                                    >
                                        <span>前往付款</span>
                                        <span className="text-base font-normal opacity-80">Check Out</span>
                                    </Button>

                                    <div className="mt-4 text-center">
                                        <span className="text-xs text-slate-300 flex items-center justify-center gap-1">
                                            <Zap className="w-3 h-3" />
                                            Secured Payment (模擬金流)
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default QuizCheckout;
