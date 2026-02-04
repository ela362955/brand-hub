import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Download, Share2, RefreshCw, Copy, Check, Sparkles, Heart, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import {
  ROLES,
  Element,
  SubMetric,
  ELEMENT_NAMES,
  SUBDIMENSION_NAMES,
  RoleId
} from '@/lib/soulData';
import { DynamicConcentricRadar } from "@/components/DynamicConcentricRadar";
import { getSelfAwakeningAdvice, getSocialImpactAdvice, getInnovationAdvice } from "@/lib/growthAdvice";
import html2canvas from 'html2canvas';
import { ShareCard } from "@/components/ShareCard";
import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence, useInView, useSpring, useMotionValue } from 'framer-motion';
import { supabase } from "@/lib/supabaseClient";
import { OTOSection } from "@/components/OTOSection";

// --- Counter Component for Animated Numbers ---
function Counter({ value, duration = 2 }: { value: number, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 10, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toString();
      }
    });
  }, [springValue]);

  return <span ref={ref} />;
}

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 50 }
  }
};

// Define interface for local usage
interface QuizResult {
  roleId: string;
  originalRoleId: RoleId;
  roleName: string;
  roleScores?: Record<RoleId, number>;
  blessing: string;
  dominantElement: Element;
  dominantSubMetric: SubMetric;
  elements: Record<Element, number>;
  subMetrics: Record<SubMetric, number>;
  icon: string;
}

export default function Result() {
  const [location, setLocation] = useLocation();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [dbId, setDbId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const resultCardRef = useRef<HTMLDivElement>(null);
  const [showShareCard, setShowShareCard] = useState(false);
  const { t } = useLanguage();

  // Audio state
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastPlayedElementRef = useRef<Element | null>(null);

  useEffect(() => {
    const initResult = async () => {
      // 1. Check for 'id' param (Supabase ID)
      const searchParams = new URLSearchParams(window.location.search);
      const idFromUrl = searchParams.get('id');
      const roleIdFromUrl = searchParams.get('role');
      const scoresFromUrl = searchParams.get('scores');

      if (idFromUrl) {
        setDbId(idFromUrl);
        // Fetch from Supabase
        const { data, error } = await supabase
          .from('quiz_results')
          .select('*')
          .eq('id', idFromUrl)
          .single();

        if (data && !error) {
          const roleData = Object.values(ROLES).find(r => r.id === data.role_id) || ROLES.king_of_action;
          setResult({
            roleId: data.role_id,
            originalRoleId: roleData.id,
            roleName: roleData.name,
            blessing: roleData.blessing,
            dominantElement: roleData.element,
            dominantSubMetric: roleData.primary_subdimension,
            elements: data.elements,
            subMetrics: data.sub_metrics,
            icon: roleData.icon
          });
          return;
        } else {
          console.error("Error fetching result:", error);
        }
      }

      // 2. Try to get result from URL params (Legacy Share)
      if (roleIdFromUrl && !result) {
        const isLegacyId = Object.values(ROLES).some((r) => r.id === roleIdFromUrl);
        const roleData = isLegacyId
          ? Object.values(ROLES).find(r => r.id === roleIdFromUrl)
          : Object.values(ROLES).find(r => r.id === 'king_of_action');

        if (roleData) {
          let elementsData: Record<Element, number>;
          let subMetricsData: Record<SubMetric, number>;

          if (scoresFromUrl) {
            try {
              const [elemScores, subScores] = scoresFromUrl.split('|');
              const [re, wv, md, th, sf] = elemScores.split(',').map(Number);
              const [sa, si, inn] = subScores.split(',').map(Number);
              elementsData = { red_eagle: re || 20, wind_voice: wv || 20, mystic_deer: md || 20, thunder_horn: th || 20, star_fox: sf || 20 };
              subMetricsData = { self_awakening: sa || 20, social_impact: si || 20, innovation: inn || 20 };
            } catch (e) {
              console.error("Error parsing scores", e);
              elementsData = { red_eagle: 20, wind_voice: 20, mystic_deer: 20, thunder_horn: 20, star_fox: 20 };
              elementsData[roleData.element] = 40;
              subMetricsData = { self_awakening: 20, social_impact: 20, innovation: 20 };
              subMetricsData[roleData.primary_subdimension] = 40;
            }
          } else {
            elementsData = { red_eagle: 20, wind_voice: 20, mystic_deer: 20, thunder_horn: 20, star_fox: 20 };
            elementsData[roleData.element] = 40;
            subMetricsData = { self_awakening: 20, social_impact: 20, innovation: 20 };
            subMetricsData[roleData.primary_subdimension] = 40;
          }

          setResult({
            roleId: roleIdFromUrl,
            originalRoleId: roleData.id,
            roleName: roleData.name,
            blessing: roleData.blessing,
            dominantElement: roleData.element,
            dominantSubMetric: roleData.primary_subdimension,
            elements: elementsData,
            subMetrics: subMetricsData,
            icon: roleData.icon
          });
          return;
        }
      }

      // 3. Try to get result from localStorage
      const resultJson = localStorage.getItem('soul_quiz_result');
      if (resultJson) {
        try {
          const quizResult = JSON.parse(resultJson);
          if (quizResult.elements && quizResult.subMetrics) {
            const resultData = {
              roleId: quizResult.roleId,
              originalRoleId: quizResult.originalRoleId || quizResult.roleId,
              roleName: quizResult.roleName,
              blessing: quizResult.blessing,
              dominantElement: quizResult.dominantElement,
              dominantSubMetric: quizResult.dominantSubMetric,
              elements: quizResult.elements,
              subMetrics: quizResult.subMetrics,
              icon: quizResult.image
            };
            setResult(resultData);

            // SAVE TO SUPABASE
            if (!idFromUrl) {
              const { data, error } = await supabase
                .from('quiz_results')
                .insert([
                  {
                    role_id: resultData.originalRoleId,
                    elements: resultData.elements,
                    sub_metrics: resultData.subMetrics,
                  }
                ])
                .select()
                .single();

              if (data && !error) {
                setDbId(data.id);
                const newUrl = `${window.location.pathname}?id=${data.id}`;
                window.history.replaceState({ path: newUrl }, '', newUrl);
              } else {
                console.error("Error saving directly:", error);
              }
            }
            localStorage.setItem('my_soul_id', quizResult.roleId);
          } else {
            console.warn("Incomplete data");
          }
        } catch (error) {
          console.error('Error parsing result:', error);
        }
      } else if (!idFromUrl && !roleIdFromUrl) {
        setLocation('/');
      }
    };

    initResult();
  }, [setLocation]);

  const playElementSound = (element: Element) => {
    if (isMuted) return;
    if (lastPlayedElementRef.current === element) return;
    const soundPath = `/sounds/${element}.wav`;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const audio = new Audio(soundPath);
    audio.volume = 0.5;
    audioRef.current = audio;
    audio.play().catch(e => console.log("Audio play failed:", e));
    lastPlayedElementRef.current = element;
  };

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="animate-spin w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t.result.generating}</p>
        </motion.div>
      </div>
    );
  }

  const elementRadarData = [
    { name: '赤鷹 (Red Eagle)', value: result.elements.red_eagle, fullMark: 45 },
    { name: '風語 (Wind Voice)', value: result.elements.wind_voice, fullMark: 45 },
    { name: '玄鹿 (Mystic Deer)', value: result.elements.mystic_deer, fullMark: 45 },
    { name: '雷角 (Thunder Horn)', value: result.elements.thunder_horn, fullMark: 45 },
    { name: '星狐 (Star Fox)', value: result.elements.star_fox, fullMark: 45 },
  ];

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
      link.download = `soul-result-${result.roleId}.png`;
      link.click();
    } catch (error) {
      console.error('Error downloading image:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyLink = () => {
    if (dbId) {
      // Use short URL with Supabase ID
      const url = `${window.location.origin}/result?id=${dbId}`;
      navigator.clipboard.writeText(url);
    } else {
      // Fallback to long URL (Legacy)
      const elemScores = [
        result.elements.red_eagle, result.elements.wind_voice, result.elements.mystic_deer,
        result.elements.thunder_horn, result.elements.star_fox
      ].join(',');
      const subScores = [
        result.subMetrics.self_awakening, result.subMetrics.social_impact, result.subMetrics.innovation
      ].join(',');
      const url = `${window.location.origin}/result?role=${result.roleId}&scores=${elemScores}|${subScores}`;
      navigator.clipboard.writeText(url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const circularRoles = [
    'king_of_action', 'challenger', 'soul_traveler', 'creative_expressor', 'resonator',
    'connector', 'emotional_soother', 'spiritual_anchor', 'protector', 'family_mission',
    'empathic_guide', 'spiritual_mentor', 'stabilizer', 'sensory_traveler', 'explorer',
    'transformer', 'change_maker', 'innovator', 'inventor', 'soul_navigator'
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-background pb-20 overflow-x-hidden"
    >
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 right-4 z-50 bg-background/80 backdrop-blur-sm shadow-sm rounded-full"
        onClick={() => setIsMuted(!isMuted)}
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </Button>

      <motion.div
        variants={containerVariants}
        className="container mx-auto px-4 py-8 max-w-4xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2 font-serif">{t.result.title}</h1>
          <p className="text-muted-foreground">{t.result.subtitle}</p>
        </motion.div>

        {/* Main Result Card */}
        <motion.div variants={itemVariants} ref={resultCardRef} className="bg-white p-1 rounded-xl mb-8">
          <Card className="border-none shadow-xl overflow-hidden bg-gradient-to-br from-background to-secondary/20">
            <CardContent className="p-0 relative">
              <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>

              <div className="relative w-full aspect-square max-w-[600px] mx-auto mt-8 mb-12">
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <div className="w-[60%] h-[60%]">
                    <DynamicConcentricRadar
                      data={elementRadarData}
                      subMetrics={result.subMetrics}
                      roleId={result.originalRoleId}
                    />
                  </div>
                </div>

                <div className="absolute inset-0 z-10 pointer-events-none">
                  {circularRoles.map((roleId, index) => {
                    const role = ROLES[roleId as RoleId];
                    const angleStep = 360 / circularRoles.length;
                    const angle = index * angleStep - 90;
                    const radian = (angle * Math.PI) / 180;
                    const radius = 42;
                    const x = 50 + radius * Math.cos(radian);
                    const y = 50 + radius * Math.sin(radian);
                    const isResultRole = role.id === result.originalRoleId;

                    return (
                      <motion.div
                        key={role.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                          scale: isResultRole ? 1 : 0.9,
                          opacity: isResultRole ? 1 : 0.7
                        }}
                        transition={{
                          delay: 0.5 + index * 0.05,
                          type: "spring",
                          stiffness: 260,
                          damping: 20
                        }}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-auto cursor-pointer`}
                        style={{ left: `${x}%`, top: `${y}%`, zIndex: isResultRole ? 20 : 10 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          playElementSound(role.element);
                        }}
                        whileHover={{ scale: 1.1, zIndex: 30 }}
                      >
                        <div className={`relative rounded-full overflow-hidden border-2 shadow-sm transition-colors duration-300 ${isResultRole ? 'w-16 h-16 border-primary shadow-primary/30 ring-4 ring-primary/10' : 'w-10 h-10 border-white/50 hover:border-primary/50'}`}>
                          <img
                            src={role.icon}
                            alt={role.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.src = `https://api.dicebear.com/7.x/identicon/svg?seed=${role.id}`; }}
                          />
                        </div>
                        {isResultRole && (
                          <motion.span
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="mt-1 text-[10px] items-center text-center whitespace-nowrap px-1.5 py-0.5 rounded-full backdrop-blur-sm text-primary bg-primary/5 font-bold"
                          >
                            {role.name}
                          </motion.span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                variants={itemVariants}
                className="px-6 pb-8 text-center relative z-20 mt-[-20px]"
              >
                <div className="inline-block mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {t.result.soulArchetype}
                  </span>
                </div>
                <h2 className="text-4xl font-bold mb-2 font-serif text-foreground">{result.roleName}</h2>
                <p className="text-xl text-muted-foreground mb-6 italic font-serif">
                  "{result.blessing}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
                  <div className="bg-secondary/30 p-4 rounded-lg border border-secondary">
                    <div className="text-sm text-muted-foreground mb-1">{t.result.dominantElement}</div>
                    <div className="font-bold text-lg flex items-center justify-center gap-2">
                      <span>{ELEMENT_NAMES[result.dominantElement].emoji}</span>
                      <span>{ELEMENT_NAMES[result.dominantElement].chinese}</span>
                    </div>
                  </div>
                  <div className="bg-secondary/30 p-4 rounded-lg border border-secondary">
                    <div className="text-sm text-muted-foreground mb-1">{t.result.soulId}</div>
                    <div className="font-bold text-lg font-mono text-primary tracking-wider">
                      {result.roleId}
                    </div>
                  </div>
                  <div className="bg-secondary/30 p-4 rounded-lg border border-secondary">
                    <div className="text-sm text-muted-foreground mb-1">{t.result.coreStrength}</div>
                    <div className="font-bold text-lg">
                      {SUBDIMENSION_NAMES[result.dominantSubMetric].chinese}
                    </div>
                  </div>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mb-12">
          <Dialog open={showShareCard} onOpenChange={setShowShareCard}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <Share2 className="w-4 h-4" />
                {t.result.shareResult}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md p-0 bg-transparent border-none shadow-none">
              <ShareCard result={result} onClose={() => setShowShareCard(false)} />
            </DialogContent>
          </Dialog>

          <Button variant="outline" onClick={handleDownload} disabled={isDownloading} className="gap-2">
            {isDownloading ? (
              <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {t.result.downloadImage}
          </Button>

          <Button variant="outline" onClick={handleCopyLink} className="gap-2">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? t.result.copied : t.result.copyLink}
          </Button>

          <Button variant="secondary" onClick={() => setLocation('/')} className="gap-2">
            <RefreshCw className="w-4 h-4" />
            {t.result.retakeQuiz}
          </Button>

          <Button
            variant="default"
            className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-none shadow-lg"
            onClick={() => setLocation('/compatibility')}
          >
            <Heart className="w-4 h-4 fill-current" />
            {t.result.soulCompatibility}
          </Button>
        </motion.div>

        {/* One-Time Offer Section */}
        <OTOSection roleName={result.roleName} />

        {/* Redesigned Secondary Content Area */}
        <motion.div variants={containerVariants} className="w-full max-w-4xl mx-auto space-y-8">

          {/* 1. 靈魂天賦卡 */}
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden border-none shadow-lg bg-gradient-to-br from-white to-purple-50">
              <CardHeader className="bg-primary/5 border-b border-primary/10 pb-4">
                <CardTitle className="flex items-center gap-3 text-xl text-primary">
                  <Sparkles className="w-6 h-6" />
                  {t.result.exclusiveAdvice || "您的靈魂天賦與成長建議"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Self Awakening */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">1</div>
                      <h3 className="font-bold text-lg">{t.result.selfAwakening}</h3>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(result.subMetrics.self_awakening / 45) * 100}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {getSelfAwakeningAdvice(result.subMetrics.self_awakening)}
                    </p>
                  </div>

                  {/* Social Impact */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold">2</div>
                      <h3 className="font-bold text-lg">{t.result.socialImpact}</h3>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(result.subMetrics.social_impact / 45) * 100}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-purple-500 rounded-full"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {getSocialImpactAdvice(result.subMetrics.social_impact)}
                    </p>
                  </div>

                  {/* Innovation */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold">3</div>
                      <h3 className="font-bold text-lg">{t.result.innovation}</h3>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(result.subMetrics.innovation / 45) * 100}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-pink-500 rounded-full"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {getInnovationAdvice(result.subMetrics.innovation)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* 2. 元素能量分佈 */}
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden border-none shadow-lg">
              <CardHeader className="bg-gray-50 border-b pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-xs">🔥</div>
                  {t.result.elementDistribution || "五大元素能量分佈"}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  {elementRadarData.map((item, index) => (
                    <motion.div
                      key={item.name}
                      className="flex flex-col items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-sm font-medium text-gray-600 mb-2">{item.name.split(' ')[0]}</span>
                      <div className="relative w-12 h-12 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            className="text-gray-200"
                          />
                          <motion.circle
                            cx="24"
                            cy="24"
                            r="20"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 20}
                            initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                            whileInView={{ strokeDashoffset: 2 * Math.PI * 20 * (1 - item.value / 45) }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="text-primary"
                          />
                        </svg>
                        <span className="absolute text-xs font-bold">
                          <Counter value={Math.round(item.value)} />
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </motion.div>
      </motion.div>
    </motion.div>
  );
}
