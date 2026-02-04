import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Heart, Zap, Shield, Sparkles, ArrowRight, Users, Share2, Download, RefreshCw, BarChart3 } from 'lucide-react';
import { ROLES, RoleId, Element, SubMetric } from '@/lib/soulData';
import { decodeSoulId, SoulIdData } from '@/lib/soulId';
import { analyzeCompatibility, CompatibilityResult } from '@/lib/compatibilityUtils';
import { DualConcentricRadar } from '@/components/DualConcentricRadar';
import html2canvas from 'html2canvas';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

// Enhanced Compatibility Analysis Logic
const performAnalysis = (id1: string, id2: string) => {
  const data1 = decodeSoulId(id1);
  const data2 = decodeSoulId(id2);

  if (!data1 || !data2) return null;

  const analysis = analyzeCompatibility(data1, data2);

  const elementOrder: Element[] = ['red_eagle', 'wind_voice', 'mystic_deer', 'star_fox', 'thunder_horn'];
  const subMetricOrder: SubMetric[] = ['self_awakening', 'social_impact', 'innovation'];

  const toRecord = (arr: number[]) => elementOrder.reduce((acc, el, i) => ({ ...acc, [el]: arr[i] }), {} as Record<Element, number>);
  const toSubRecord = (arr: number[]) => subMetricOrder.reduce((acc, el, i) => ({ ...acc, [el]: arr[i] }), {} as Record<SubMetric, number>);

  return {
    ...analysis,
    data1: { ...data1, elementsRecord: toRecord(data1.elements), subMetricsRecord: toSubRecord(data1.subMetrics) },
    data2: { ...data2, elementsRecord: toRecord(data2.elements), subMetricsRecord: toSubRecord(data2.subMetrics) },
    role1: ROLES[data1.roleId as RoleId],
    role2: ROLES[data2.roleId as RoleId]
  };
};

const Compatibility = () => {
  const [myId, setMyId] = useState('');
  const [partnerId, setPartnerId] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState('');
  const resultCardRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = () => {
    if (!myId || !partnerId) return;

    setIsAnalyzing(true);
    setError('');
    setResult(null);

    // Simulate API call/Analysis time
    setTimeout(() => {
      const analysis = performAnalysis(myId, partnerId);

      if (!analysis) {
        setError('無效的靈魂 ID，請檢查輸入是否正確。');
        setIsAnalyzing(false);
        return;
      }

      setResult(analysis);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleDownload = async () => {
    if (!resultCardRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `soul-compatibility-${myId}-${partnerId}.png`;
      link.click();
    } catch (error) {
      console.error('Error downloading image:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Beta 功能
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">靈魂合盤分析</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            輸入你與朋友（或伴侶）的測驗結果 ID，解鎖你們之間的能量互動密碼。
            <br />
            <span className="text-xs opacity-70">* ID 可在測驗結果卡片的左下角找到 (例如: K2-7X9Y-A1)</span>
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Input Section */}
          <GlassCard className="p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground/70 mb-2">你的 ID</label>
                <Input
                  placeholder="例如: K2-7X9Y-A1"
                  value={myId}
                  onChange={(e) => setMyId(e.target.value)}
                  className="bg-white/50 border-white/40 focus:bg-white/80 transition-all font-mono"
                />
              </div>

              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground/70 mb-2">對方的 ID</label>
                <Input
                  placeholder="例如: B5-3Z2W-C9"
                  value={partnerId}
                  onChange={(e) => setPartnerId(e.target.value)}
                  className="bg-white/50 border-white/40 focus:bg-white/80 transition-all font-mono"
                />
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 flex items-center gap-2">
                  <span className="font-bold">!</span> {error}
                </div>
              )}

              <Button
                onClick={handleAnalyze}
                disabled={!myId || !partnerId || isAnalyzing}
                className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-all shadow-lg"
              >
                {isAnalyzing ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span> 分析能量場中...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Heart className="w-5 h-5" /> 開始合盤
                  </span>
                )}
              </Button>
            </div>
          </GlassCard>

          {/* Result Section */}
          <div className="relative min-h-[400px]">
            {!result && !isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-black/5 rounded-3xl">
                <Users className="w-16 h-16 text-black/10 mb-4" />
                <h3 className="text-xl font-medium text-black/30">等待輸入 ID...</h3>
                <p className="text-sm text-black/20 mt-2">輸入雙方 ID 後，<br />右側將顯示詳細的合盤報告</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative w-32 h-32">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-4 border-primary/30 border-t-primary rounded-full"
                  />
                </div>
                <p className="mt-6 text-primary font-medium animate-pulse">正在連結兩個靈魂...</p>
              </div>
            )}

            {result && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div ref={resultCardRef} className="bg-white p-6 rounded-3xl shadow-xl border border-primary/20 relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-tr-full"></div>

                  <div className="text-center mb-6 relative z-10">
                    <div className="flex justify-center items-center gap-4 mb-4">
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md mb-2">
                          <img src={result.role1.icon} alt={result.role1.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground">{result.role1.name}</span>
                      </div>
                      <div className="text-xl font-bold text-primary animate-pulse">×</div>
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md mb-2">
                          <img src={result.role2.icon} alt={result.role2.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-[10px] font-bold text-muted-foreground">{result.role2.name}</span>
                      </div>
                    </div>

                    <h2 className="text-base font-bold text-foreground mb-1">
                      靈魂契合度
                    </h2>
                    <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                      {result.totalScore}%
                    </div>
                    <div className="text-[10px] font-bold text-primary/70 mt-1 uppercase tracking-widest">
                      {result.relationshipType}
                    </div>
                  </div>

                  {/* Dual Radar Section */}
                  <div className="mb-6 flex justify-center scale-90 origin-center bg-slate-50/50 rounded-2xl p-2 border border-slate-100">
                    <div className="w-full max-w-[280px] aspect-square">
                      <DualConcentricRadar
                        elements1={result.data1.elementsRecord}
                        subMetrics1={result.data1.subMetricsRecord}
                        elements2={result.data2.elementsRecord}
                        subMetrics2={result.data2.subMetricsRecord}
                        width={280}
                        height={280}
                      />
                    </div>
                  </div>

                  <div className="space-y-5 relative z-10">
                    {/* Detailed Scores */}
                    <div className="grid grid-cols-2 gap-4 bg-white/50 p-3 rounded-xl border border-white">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                          <span>靈魂共鳴</span>
                          <span className="text-blue-600">{result.resonanceScore}%</span>
                        </div>
                        <div className="h-1 w-full bg-blue-50 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${result.resonanceScore}%` }} />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                          <span>能量互補</span>
                          <span className="text-purple-600">{result.complementScore}%</span>
                        </div>
                        <div className="h-1 w-full bg-purple-50 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 rounded-full" style={{ width: `${result.complementScore}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="bg-secondary/30 p-4 rounded-xl border border-secondary/50">
                      <h3 className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Zap className="w-3 h-3" /> 深度契合分析
                      </h3>
                      <p className="text-slate-600 text-[13px] leading-relaxed">
                        {result.advice}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-100">
                        <div className="text-[9px] font-black text-amber-600 uppercase mb-1 flex items-center gap-1">
                          <Sparkles className="w-2 h-2" /> 最強連結
                        </div>
                        <div className="font-bold text-slate-700 text-xs">{result.elementAnalysis.strongestConnection} 能量</div>
                      </div>
                      <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100">
                        <div className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-1">
                          <Heart className="w-2 h-2" /> 成長課題
                        </div>
                        <div className="font-bold text-slate-700 text-xs">{result.elementAnalysis.weakestConnection} 能量</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/5 flex gap-3">
                    <Button
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
                    >
                      {isDownloading ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" /> 下載卡片
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Compatibility;
