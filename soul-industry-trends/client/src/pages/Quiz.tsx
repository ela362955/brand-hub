import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, ChevronLeft, ChevronRight, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { QUESTIONS, ROLES, OPPOSITE_PAIRS, RoleId, Element, SubMetric } from "@/lib/soulData";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabaseClient";
import { generateSoulId } from "@/lib/soulId";

type QuizPhase = 'intro' | 'quiz' | 'analyzing' | 'capture';

/**
 * 靈魂根源多維度測驗 - 問卷頁面
 * 45題Likert量表，分為五大元素與三大子維度
 */
export default function Quiz() {
  const [location, setLocation] = useLocation();
  const questions = QUESTIONS;

  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(45).fill(0));
  const [hasError, setHasError] = useState(false);
  // isAnalyzing is now handled by 'phase' state
  const [isMuted, setIsMuted] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Audio Refs
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const clickSfxRef = useRef<HTMLAudioElement | null>(null);
  const revealSfxRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio
  useEffect(() => {
    // Create audio elements
    bgmRef.current = new Audio('https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3'); // Ambient wind/nature
    bgmRef.current.loop = true;
    bgmRef.current.volume = 0.3;

    clickSfxRef.current = new Audio('https://cdn.pixabay.com/audio/2022/03/15/audio_7777777777.mp3'); // Soft click (placeholder)
    clickSfxRef.current.volume = 0.4;

    revealSfxRef.current = new Audio('https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a73467.mp3'); // Magical reveal
    revealSfxRef.current.volume = 0.6;

    // Start BGM on user interaction (browser policy)
    const startAudio = () => {
      if (bgmRef.current && !isMuted) {
        bgmRef.current.play().catch(e => console.log("Audio autoplay blocked:", e));
      }
      document.removeEventListener('click', startAudio);
    };
    document.addEventListener('click', startAudio);

    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current = null;
      }
      document.removeEventListener('click', startAudio);
    };
  }, []);

  // Toggle Mute
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
    if (bgmRef.current) {
      if (!isMuted) {
        bgmRef.current.pause();
      } else {
        bgmRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
    }
  };

  // Play Click SFX
  const playClick = () => {
    if (clickSfxRef.current && !isMuted) {
      clickSfxRef.current.currentTime = 0;
      clickSfxRef.current.play().catch(() => { });
    }
  };

  // 每頁顯示3題
  const QUESTIONS_PER_PAGE = 3;
  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const startIdx = currentPage * QUESTIONS_PER_PAGE;
  const endIdx = Math.min(startIdx + QUESTIONS_PER_PAGE, questions.length);
  const currentQuestions = questions.slice(startIdx, endIdx);

  // 計算進度
  const answeredCount = answers.filter(a => a > 0).length;
  const progress = (answeredCount / 45) * 100;

  // 處理答案變更
  const handleAnswerChange = (questionIdx: number, value: number) => {
    playClick();
    const newAnswers = [...answers];
    newAnswers[questionIdx] = value;
    setAnswers(newAnswers);
    setHasError(false);
  };

  // 下一頁
  const handleNext = () => {
    // 檢查當前頁的所有題目是否都已回答
    const pageAnswered = currentQuestions.every((q, idx) => answers[startIdx + idx] > 0);
    if (!pageAnswered) {
      setHasError(true);
      return;
    }
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  // 上一頁
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // 提交測驗
  const handleSubmit = () => {
    // 檢查是否所有題目都已回答
    if (answers.some(a => a === 0)) {
      setHasError(true);
      return;
    }

    // Start analyzing animation
    setPhase('analyzing');

    // Simulate analysis time then show lead capture
    setTimeout(() => {
      setPhase('capture');
    }, 3000);
  };

  // Submit Lead Info & Save Result
  const handleLeadSubmit = async () => {
    if (!userInfo.email || !userInfo.name) return; // Basic validation
    setIsSubmitting(true);

    // 計算結果
    const elementScores: Record<Element, number> = {
      red_eagle: 0, wind_voice: 0, mystic_deer: 0, thunder_horn: 0, star_fox: 0
    };
    const subMetricScores: Record<SubMetric, number> = {
      self_awakening: 0, social_impact: 0, innovation: 0
    };
    const roleScores: Record<RoleId, number> = {} as any;

    // 初始化角色分數
    Object.keys(ROLES).forEach(roleId => {
      roleScores[roleId as RoleId] = 0;
    });

    // 遍歷所有答案進行計算
    answers.forEach((score, idx) => {
      const question = questions[idx];

      // 1. 元素分數累加 (直接加總)
      elementScores[question.element] += score;

      // 2. 子維度分數累加 (直接加總)
      subMetricScores[question.subMetric] += score;

      // 3. 角色分數計算 (包含對立面邏輯)
      // 主要角色加分：分數越高，該角色特質越強
      roleScores[question.primaryRole] += score;

      // 對立角色加分：分數越低 (如選1)，代表傾向於對立面
      // 例如：如果不喜歡「變動」(選1)，則「穩定」角色加分
      if (score <= 2) {
        const oppositeRole = OPPOSITE_PAIRS[question.primaryRole];
        if (oppositeRole) {
          // 轉換分數：1分->加4分, 2分->加2分
          const bonus = score === 1 ? 4 : 2;
          roleScores[oppositeRole] += bonus;
        }
      }
    });

    // 找出最高分的元素
    let maxElementScore = -1;
    let dominantElement: Element = 'red_eagle';
    (Object.entries(elementScores) as [Element, number][]).forEach(([ele, score]) => {
      if (score > maxElementScore) {
        maxElementScore = score;
        dominantElement = ele;
      }
    });

    // 找出最高分的子維度
    let maxSubMetricScore = -1;
    let dominantSubMetric: SubMetric = 'self_awakening';
    (Object.entries(subMetricScores) as [SubMetric, number][]).forEach(([sub, score]) => {
      if (score > maxSubMetricScore) {
        maxSubMetricScore = score;
        dominantSubMetric = sub;
      }
    });

    // 找出最高分的角色
    let maxRoleScore = -1;
    let dominantRole: RoleId = 'king_of_action';
    (Object.entries(roleScores) as [RoleId, number][]).forEach(([role, score]) => {
      if (score > maxRoleScore) {
        maxRoleScore = score;
        dominantRole = role;
      }
    });

    const resultRole = ROLES[dominantRole];

    // Generate Unique Soul ID
    const uniqueSoulId = generateSoulId({
      roleId: dominantRole,
      elements: [
        elementScores.red_eagle,
        elementScores.wind_voice,
        elementScores.mystic_deer,
        elementScores.thunder_horn,
        elementScores.star_fox
      ],
      subMetrics: [
        subMetricScores.self_awakening,
        subMetricScores.social_impact,
        subMetricScores.innovation
      ]
    });

    // 建構完整結果物件
    const finalResult = {
      id: resultRole.id,
      name: resultRole.name,
      element: resultRole.element,
      image: resultRole.icon,
      elements: elementScores,
      subMetrics: subMetricScores,
      dominantElement: dominantElement,
      dominantSubMetric: dominantSubMetric,
      roleId: uniqueSoulId, // Use the unique ID here
      originalRoleId: dominantRole, // Keep original for reference
      roleName: resultRole.name,
      blessing: resultRole.blessing,
      timestamp: Date.now(),
      roleScores: roleScores
    };

    // 保存結果到 localStorage
    localStorage.setItem('soul_quiz_result', JSON.stringify(finalResult));
    localStorage.setItem('soul_user_name', userInfo.name);
    localStorage.setItem('soul_user_email', userInfo.email);

    // Save to Supabase
    try {
      const { data, error } = await supabase
        .from('quiz_results')
        .insert([
          {
            role_id: dominantRole,
            elements: elementScores,
            sub_metrics: subMetricScores,
            email: userInfo.email,
            user_name: userInfo.name,
            soul_id_tag: uniqueSoulId
          }
        ])
        .select()
        .single();

      if (error) {
        console.error("Supabase Save Error:", error);
      }

      if (data) {
        // Use the ID from DB
        if (revealSfxRef.current && !isMuted) {
          revealSfxRef.current.play().catch(() => { });
        }
        setLocation(`/result?id=${data.id}`);
      } else {
        // Fallback
        if (revealSfxRef.current && !isMuted) {
          revealSfxRef.current.play().catch(() => { });
        }
        setLocation('/result');
      }

    } catch (err) {
      console.error("Submission Error:", err);
      // Fallback
      setLocation('/result');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Views ---

  // 1. Intro View
  if (phase === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2994&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>

        <div className="relative z-10 text-center max-w-3xl space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4">
            <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
            <span className="text-sm font-medium text-purple-200 uppercase tracking-widest">2026 靈魂藍圖</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-pink-200 drop-shadow-lg leading-tight">
            探索你的<br />靈魂原型
          </h1>

          <p className="text-xl md:text-2xl text-purple-100/80 max-w-2xl mx-auto leading-relaxed font-light">
            揭開你隱藏的靈性天賦、力量元素，以及在新時代中的角色。宇宙正在等待著你。
          </p>

          <Button
            onClick={() => {
              playClick();
              setPhase('quiz');
            }}
            size="lg"
            className="text-lg px-12 py-8 rounded-full bg-white text-purple-900 hover:bg-purple-100 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)] font-semibold"
          >
            開始旅程
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>

          <p className="text-sm text-white/30 pt-8">
            需時 3 分鐘 • 45 道問題 • 深度分析
          </p>
        </div>
      </div>
    );
  }

  // 3. Analyzing View
  if (phase === 'analyzing') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        <div className="text-center space-y-6 animate-in fade-in duration-500">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-ping"></div>
            <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto w-12 h-12 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-serif font-bold">正在連結靈魂檔案...</h2>
          <p className="text-muted-foreground animate-pulse">分析元素共振中...</p>
        </div>
      </div>
    );
  }

  // 4. Capture View
  if (phase === 'capture') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 py-12 flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-in slide-in-from-bottom-8 duration-700">
          <Card className="bg-white/80 backdrop-blur-xl border-white/60 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>

            <CardHeader className="text-center pt-10 pb-2">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 text-3xl shadow-inner">
                🔮
              </div>
              <CardTitle className="text-3xl font-serif font-bold text-gray-900">分析完成</CardTitle>
              <CardDescription className="text-lg text-gray-600 mt-2">
                您的靈魂藍圖已準備就緒，等待揭曉。
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6 p-8">
              <p className="text-center text-muted-foreground text-sm">
                請輸入您的資料以解鎖完整報告，包含您的 <span className="font-semibold text-purple-600">主導元素</span> 與 <span className="font-semibold text-purple-600">靈魂原型</span>。
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">您的姓名</Label>
                  <Input
                    id="name"
                    placeholder="e.g. Alice"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                    className="bg-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">電子郵件</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="alice@example.com"
                    value={userInfo.email}
                    onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                    className="bg-white/50"
                  />
                </div>
              </div>

              <Button
                onClick={handleLeadSubmit}
                className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg transition-all transform hover:scale-[1.02]"
                disabled={!userInfo.name || !userInfo.email || isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    儲存中...
                  </div>
                ) : (
                  <>
                    揭曉我的結果 <Sparkles className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground/60">
                我們尊重您的隱私。絕無垃圾郵件，只有靈魂的共鳴。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 py-12">
      <div className="container max-w-2xl">
        {/* 頁頭 */}
        <div className="text-center mb-12 relative">
          <button
            onClick={toggleMute}
            className="absolute right-0 top-0 p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors"
            title={isMuted ? "開啟音效" : "靜音"}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/30 backdrop-blur-md border border-white/40 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">靈魂根源多維度測驗</span>
          </div>
          <h1 className="font-serif text-4xl font-bold mb-4">探索你的靈魂本質</h1>
          <p className="text-muted-foreground">
            透過45題深度問卷，發現你的五大元素與靈魂角色
          </p>
        </div>

        {/* 進度條 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">進度</span>
            <span className="text-sm text-muted-foreground">
              {answeredCount} / 45 題已完成
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* 主要卡片 */}
        <Card className="bg-white/60 backdrop-blur-xl border-white/60 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-xl">
              第 {currentPage + 1} 頁 / 共 {totalPages} 頁
            </CardTitle>
            <CardDescription>
              請根據您的真實感受，選擇最符合的程度
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* 錯誤提示 */}
            {hasError && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">
                  請完成此頁的所有題目才能繼續
                </p>
              </div>
            )}

            {/* 題目列表 */}
            <div className="space-y-8">
              {currentQuestions.map((question, pageIdx) => {
                const globalIdx = startIdx + pageIdx;
                const currentAnswer = answers[globalIdx];

                return (
                  <div key={question.id} className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                        {globalIdx + 1}
                      </div>
                      <p className="text-base font-medium text-foreground pt-1">
                        {question.text}
                      </p>
                    </div>

                    {/* Likert 量表 */}
                    <RadioGroup
                      value={currentAnswer.toString()}
                      onValueChange={(val) => handleAnswerChange(globalIdx, parseInt(val))}
                    >
                      <div className="flex items-center justify-between gap-2 ml-11">
                        {[1, 2, 3, 4, 5].map((value) => (
                          <div key={value} className="flex flex-col items-center gap-2">
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value={String(value)} id={`q${globalIdx}-${value}`} />
                            </div>
                            <Label htmlFor={`q${globalIdx}-${value}`} className="text-xs text-muted-foreground cursor-pointer">
                              {value === 1 && '完全不符'}
                              {value === 2 && '不太符'}
                              {value === 3 && '普通'}
                              {value === 4 && '符合'}
                              {value === 5 && '完全符合'}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* 導航按鈕 */}
        <div className="flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="rounded-full"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            上一頁
          </Button>

          <div className="text-sm text-muted-foreground">
            第 {currentPage + 1} 頁 / 共 {totalPages} 頁
          </div>

          {currentPage < totalPages - 1 ? (
            <Button
              onClick={handleNext}
              className="rounded-full bg-primary hover:bg-primary/90"
            >
              下一頁
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="rounded-full bg-primary hover:bg-primary/90"
            >
              完成測驗
              <Sparkles className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>

        {/* 提示文字 */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-700">
            💡 <strong>提示</strong>：沒有對或錯的答案，請根據您的直覺與真實感受作答。您的答案將幫助我們為您呈現最準確的靈魂角色。
          </p>
        </div>
      </div>
    </div>
  );
}
