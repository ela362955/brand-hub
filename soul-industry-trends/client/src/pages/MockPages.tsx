
import React, { useEffect, useState } from 'react';
import { useRoute } from "wouter";
import { ArrowLeft, PlayCircle, FileText, CheckCircle2 } from 'lucide-react';

const MockLayout = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <a href="/dashboard" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <h1 className="text-xl font-bold font-serif">{title}</h1>
                </div>
                <div className="px-3 py-1 bg-amber-500 rounded text-xs font-bold text-white uppercase tracking-wider">
                    Mock Page
                </div>
            </div>
            <div className="p-8">
                {children}
            </div>
        </div>
    </div>
);

export const OrderDetail = () => {
    const [match, params] = useRoute("/orders/:id");
    const id = match ? params.id : "Unknown";

    return (
        <MockLayout title={`訂單詳情 #${id}`}>
            <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-green-50 text-green-800 rounded-lg border border-green-200">
                    <CheckCircle2 className="w-6 h-6" />
                    <span className="font-bold">訂單已完成付款</span>
                </div>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">購買項目</h3>
                        <p className="text-lg font-bold text-slate-800">高維顯化法則：大師班</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">支付金額</h3>
                        <p className="text-lg font-bold text-amber-600">$ 8,800 TWD</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">交易時間</h3>
                        <p className="font-mono text-slate-600">2026-01-20 14:30:22</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">支付方式</h3>
                        <p className="text-slate-600">Credit Card (**** 4242)</p>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4">交易 API 回應 (模擬)</h3>
                    <pre className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                        {`{
  "id": "${id}",
  "status": "paid",
  "amount": 8800,
  "currency": "TWD",
  "items": [
    { "id": "COURSE-001", "name": "高維顯化法則：大師班" }
  ],
  "customer": {
    "id": "USR-1002",
    "email": "student@example.com"
  },
  "created_at": "2026-01-20T14:30:22Z"
}`}
                    </pre>
                </div>
            </div>
        </MockLayout>
    );
};

export const CoursePlayer = () => {
    const [match, params] = useRoute("/course/:id");
    const id = match ? params.id : "Unknown";

    return (
        <MockLayout title="課程播放室">
            <div className="aspect-video bg-slate-900 rounded-xl relative flex items-center justify-center group cursor-pointer overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1200')] bg-cover opacity-50"></div>
                <PlayCircle className="w-20 h-20 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" />
                <div className="absolute bottom-4 left-4 text-white z-10">
                    <h2 className="text-xl font-bold mb-1">Lesson 1: 顯化的基礎原理</h2>
                    <p className="text-sm text-slate-300">課程 ID: {id}</p>
                </div>

                {/* Progress Bar Mock */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                    <div className="h-full w-1/3 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="col-span-2 space-y-4">
                    <h2 className="text-2xl font-bold text-slate-800">課程大綱</h2>
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={`p-4 rounded-lg flex items-center justify-between ${i === 1 ? 'bg-amber-50 border border-amber-200' : 'bg-white border border-slate-100 hover:bg-slate-50'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i === 1 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'}`}>{i}</div>
                                <span className={i === 1 ? 'font-bold text-amber-900' : 'text-slate-600'}>單元 {i}: {['原理介紹', '信念清理', '視覺化引導', '行動計畫', '案例分析'][i - 1]}</span>
                            </div>
                            <span className="text-xs text-slate-400">15:00</span>
                        </div>
                    ))}
                </div>
                <div className="col-span-1">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <h3 className="font-bold text-slate-700 mb-4">課程資源</h3>
                        <button className="w-full flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:border-amber-400 hover:text-amber-600 transition-all mb-2">
                            <FileText className="w-4 h-4" /> 講義 PDF 下載
                        </button>
                    </div>
                </div>
            </div>
        </MockLayout>
    );
};

export const QuestionnaireDetail = () => {
    const [match, params] = useRoute("/questionnaire/:id");
    const id = match ? params.id : "Unknown";

    return (
        <MockLayout title={`問卷回覆 #${id}`}>
            <div className="bg-amber-50 border border-amber-100 p-4 rounded-lg mb-8 text-amber-800 text-sm">
                此問卷由學員 <strong>陳小明</strong> 於 2026/01/25 10:30 提交
            </div>

            <div className="space-y-8">
                <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">基本資料</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="text-xs text-slate-500">LINE ID</label><div className="font-medium">@ming_chen</div></div>
                        <div><label className="text-xs text-slate-500">職業</label><div className="font-medium">自由接案設計師</div></div>
                    </div>
                </section>

                <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">核心問題</h3>
                    <div className="space-y-6">
                        <div>
                            <p className="font-bold text-slate-800 mb-2">🤔 目前困擾你或你最想改變的是什麼？</p>
                            <div className="p-4 bg-slate-50 rounded-lg text-slate-700 leading-relaxed">
                                最近接案雖然穩定，但一直無法提高報價，總覺得自己不值得更高的價格。這導致工作量很大但收入卻沒有成正比增長，感到很焦慮。
                            </div>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 mb-2">⚠️ 過去因為這件事沒有改變，對你的生命造成多大的影響？</p>
                            <div className="p-4 bg-slate-50 rounded-lg text-slate-700 leading-relaxed">
                                犧牲了陪伴家人的時間，身體也開始出現過勞的狀況。自信心越來越低落。
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </MockLayout>
    );
};
