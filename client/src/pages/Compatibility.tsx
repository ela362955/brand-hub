import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Heart, Zap, Shield, Sparkles, ArrowRight, Users, Share2, Download, RefreshCw } from 'lucide-react';
import { ROLES, RoleId } from '@/lib/soulData';
import { decodeSoulId } from '@/lib/soulId';
import html2canvas from 'html2canvas';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

// Compatibility Logic
const calculateCompatibility = (id1: string, id2: string) => {
  const data1 = decodeSoulId(id1);
  const data2 = decodeSoulId(id2);
  
  if (!data1 || !data2) return null;

  const role1 = ROLES[data1.roleId];
  const role2 = ROLES[data2.roleId];
  
  if (!role1 || !role2) return null;

  const elementMap: Record<string, string> = {
    'red-eagle': 'fire',
    'wind-whisper': 'air',
    'mystic-deer': 'water',
    'star-fox': 'earth',
    'thunder-horn': 'thunder'
  };

  const type1 = elementMap[role1.element];
  const type2 = elementMap[role2.element];

  // Calculate score based on detailed submetrics if available
  // Calculate cosine similarity of submetrics vectors
  const vec1 = data1.subMetrics;
  const vec2 = data2.subMetrics;
  
  let dotProduct = 0;
  let mag1 = 0;
  let mag2 = 0;
  
  for (let i = 0; i < 3; i++) {
    dotProduct += vec1[i] * vec2[i];
    mag1 += vec1[i] * vec1[i];
    mag2 += vec2[i] * vec2[i];
  }
  
  mag1 = Math.sqrt(mag1);
  mag2 = Math.sqrt(mag2);
  
  const similarity = mag1 && mag2 ? dotProduct / (mag1 * mag2) : 0.5;
  
  // Base score from similarity (0.5-1.0 range mapped to 60-100)
  let score = Math.round(60 + (similarity * 40));

  // Adjust score based on element compatibility
  let type = 'neutral'; 
  let keywords = ['互相學習', '共同成長'];
  let description = "你們的能量場有著獨特的互動方式。";

  if (type1 === type2) {
    score += 10;
    type = 'harmonious';
    keywords = ['靈魂共鳴', '默契十足', '心有靈犀'];
    description = "你們擁有相似的靈魂頻率，能夠深刻理解對方的想法與感受，是彼此最強大的支持者。";
  } else if (
    (type1 === 'fire' && type2 === 'air') || (type1 === 'air' && type2 === 'fire') ||
    (type1 === 'water' && type2 === 'earth') || (type1 === 'earth' && type2 === 'water')
  ) {
    score += 15;
    type = 'harmonious';
    keywords = ['相輔相成', '能量加乘', '最佳拍檔'];
    description = "你們的能量互補性極強，在一起能激發出比單獨一人更大的潛能，是天造地設的一對。";
  } else if (
    (type1 === 'fire' && type2 === 'water') || (type1 === 'water' && type2 === 'fire') ||
    (type1 === 'thunder' && type2 === 'earth') || (type1 === 'earth' && type2 === 'thunder')
  ) {
    score -= 5;
    type = 'challenging';
    keywords = ['磨合成長', '火花四射', '突破舒適'];
    description = "你們的相遇是為了讓彼此看見不同的世界。雖然偶有摩擦，但正是這些差異帶來了最深刻的成長。";
  }
  
  // Cap score at 100
  score = Math.min(100, Math.max(0, score));

  return { score, type, keywords, description, role1, role2 };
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
      const analysis = calculateCompatibility(myId, partnerId);
      
      if (!analysis) {
        setError('無效的靈魂 ID，請檢查輸入是否正確。');
        setIsAnalyzing(false);
        return;
      }

      setResult(analysis);
      setIsAnalyzing(false);
    }, 2000);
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
                <p className="text-sm text-black/20 mt-2">輸入雙方 ID 後，<br/>右側將顯示詳細的合盤報告</p>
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
                <div ref={resultCardRef} className="bg-white p-8 rounded-3xl shadow-xl border border-primary/20 relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-tr-full"></div>

                  <div className="text-center mb-8 relative z-10">
                    <div className="flex justify-center items-center gap-4 mb-6">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md mb-2">
                          <img src={result.role1.icon} alt={result.role1.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground">{result.role1.name}</span>
                      </div>
                      <div className="text-2xl font-bold text-primary animate-pulse">×</div>
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md mb-2">
                          <img src={result.role2.icon} alt={result.role2.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground">{result.role2.name}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      靈魂契合度
                    </h2>
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                      {result.score}%
                    </div>
                  </div>

                  <div className="space-y-6 relative z-10">
                    <div className="bg-secondary/30 p-4 rounded-xl">
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" /> 能量互動模式
                      </h3>
                      <p className="text-foreground/80 text-sm leading-relaxed">
                        {result.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Shield className="w-4 h-4" /> 關係關鍵字
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {result.keywords.map((kw: string, idx: number) => (
                          <span key={idx} className="px-3 py-1 bg-white rounded-md text-sm text-foreground/70 shadow-sm border border-black/5">
                            #{kw}
                          </span>
                        ))}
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
