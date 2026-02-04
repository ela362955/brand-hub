import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, ChevronLeft, ChevronRight, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { QUESTIONS, ROLES, OPPOSITE_PAIRS, RoleId, Element, SubMetric } from "@/lib/soulData";
import { generateSoulId } from "@/lib/soulId";

/**
 * 靈魂根源多維度測驗 - 問卷頁面
 * 靈魂根源多維度測驗 - 問卷頁面
 * 45題，每題3個選項（正向、對立、綜合）
 */
export default function Quiz() {
  const [location, setLocation] = useLocation();
  const questions = QUESTIONS;

  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(45).fill(0));
  const [hasError, setHasError] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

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

    setIsAnalyzing(true);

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
    answers.forEach((answerValue, idx) => {
      const question = questions[idx];
      // answerValue: 1 = Option A (Role A), 2 = Option B (Role B), 3 = Option C (Both)

      // Helper function to add scores to Role, Element, and SubMetric
      const addScores = (roleId: RoleId, points: number) => {
        // Add to Role
        roleScores[roleId] += points;

        // Add to Element & SubMetric (Look up role data)
        const roleData = ROLES[roleId];
        if (roleData) {
          elementScores[roleData.element] += points;
          subMetricScores[roleData.primary_subdimension] += points;
        }
      };

      if (answerValue === 1) {
        // 選項 A: Role A + 5
        addScores(question.roleA, 5);
      }
      else if (answerValue === 2) {
        // 選項 B: Role B + 5
        addScores(question.roleB, 5);
      }
      else if (answerValue === 3) {
        // 選項 C (兩者皆是): Role A + 2, Role B + 2
        addScores(question.roleA, 2);
        addScores(question.roleB, 2);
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

    // 播放音效並跳轉
    if (revealSfxRef.current && !isMuted) {
      revealSfxRef.current.play().catch(() => { });
    }

    setTimeout(() => {
      setLocation('/result');
    }, 2000);
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        <div className="text-center space-y-6">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-ping"></div>
            <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto w-12 h-12 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-serif font-bold">正在連結您的靈魂檔案...</h2>
          <p className="text-muted-foreground">分析五大元素能量中</p>
        </div>
      </div>
    );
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

                    {/* 3-Option Button Group */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ml-0 md:ml-11">
                      {/* Option A (1): Role A Label */}
                      <Button
                        variant={currentAnswer === 1 ? "default" : "outline"}
                        className={`h-auto py-4 px-4 text-left justify-start whitespace-normal transition-all ${currentAnswer === 1
                            ? "bg-primary text-white shadow-md scale-[1.02]"
                            : "hover:bg-secondary/50 hover:border-primary/50"
                          }`}
                        onClick={() => handleAnswerChange(globalIdx, 1)}
                      >
                        <div className="flex flex-col items-start gap-1">
                          <span className="text-xs font-bold opacity-70">選項 A</span>
                          <span className="text-sm">{question.optionALabel}</span>
                        </div>
                      </Button>

                      {/* Option B (2): Role B Label */}
                      <Button
                        variant={currentAnswer === 2 ? "default" : "outline"}
                        className={`h-auto py-4 px-4 text-left justify-start whitespace-normal transition-all ${currentAnswer === 2
                            ? "bg-primary text-white shadow-md scale-[1.02]"
                            : "hover:bg-secondary/50 hover:border-primary/50"
                          }`}
                        onClick={() => handleAnswerChange(globalIdx, 2)}
                      >
                        <div className="flex flex-col items-start gap-1">
                          <span className="text-xs font-bold opacity-70">選項 B</span>
                          <span className="text-sm">
                            {question.optionBLabel}
                          </span>
                        </div>
                      </Button>

                      {/* Option C (3): Both / Balance */}
                      <Button
                        variant={currentAnswer === 3 ? "default" : "outline"}
                        className={`h-auto py-4 px-4 text-left justify-start whitespace-normal transition-all ${currentAnswer === 3
                          ? "bg-primary text-white shadow-md scale-[1.02]"
                          : "hover:bg-secondary/50 hover:border-primary/50"
                          }`}
                        onClick={() => handleAnswerChange(globalIdx, 3)}
                      >
                        <div className="flex flex-col items-start gap-1">
                          <span className="text-xs font-bold opacity-70">選項 C</span>
                          <span className="text-sm">
                            兩者皆有 / 我覺得這兩種特質在不同時候都會出現
                          </span>
                        </div>
                      </Button>
                    </div>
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
            💡 <strong>提示</strong>：請仔細閱讀選項 A 與選項 B，選擇最符合您當下狀態的描述。如果覺得兩者同時存在，請選擇選項 C。
          </p>
        </div>
      </div>
    </div>
  );
}
