import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Download, Share2, RefreshCw, Copy, Check, Lightbulb, Users, Sparkles, Heart, Volume2, VolumeX } from "lucide-react";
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
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from '@/contexts/LanguageContext';

// Define the structure of the result object from Quiz.tsx
interface QuizResult {
  id: string;
  name: string;
  element: string;
  image: string;
  elements: Record<Element, number>;
  subMetrics: Record<SubMetric, number>;
  dominantElement: Element;
  dominantSubMetric: SubMetric;
  blessing: string;
  roleId: string; // Changed to string to support unique ID
  originalRoleId: RoleId; // Added to keep track of the base role
  roleName: string;
  roleScores?: Record<RoleId, number>;
}

export default function Result() {
  const [location, setLocation] = useLocation();
  const [result, setResult] = useState<any>(null); // Using any to accommodate the merged structure
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const resultCardRef = useRef<HTMLDivElement>(null);
  const [showShareCard, setShowShareCard] = useState(false);
  const { t } = useLanguage();

  // Audio state
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastPlayedElementRef = useRef<Element | null>(null);

  // Rotation state for mobile touch interaction
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startAngle, setStartAngle] = useState(0);
  const [startRotation, setStartRotation] = useState(0);
  const circleRef = useRef<HTMLDivElement>(null);
  const lastRotationRef = useRef(0);
  const velocityRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // 1. Try to get result from localStorage (quiz completion)
    const resultJson = localStorage.getItem('soul_quiz_result');

    if (resultJson) {
      try {
        const quizResult = JSON.parse(resultJson);
        // Use the actual scores from the quiz result
        if (quizResult.elements && quizResult.subMetrics) {
          setResult({
            roleId: quizResult.roleId, // This is now the unique ID
            originalRoleId: quizResult.originalRoleId || quizResult.roleId, // Fallback for legacy data
            roleName: quizResult.roleName,
            blessing: quizResult.blessing,
            dominantElement: quizResult.dominantElement,
            dominantSubMetric: quizResult.dominantSubMetric,
            elements: quizResult.elements,
            subMetrics: quizResult.subMetrics,
            icon: quizResult.image,
            roleScores: quizResult.roleScores,
          });
          // Save unique ID to localStorage for Compatibility page to use
          localStorage.setItem('my_soul_id', quizResult.roleId);
          return; // early exit after successful load
        }
      } catch (error) {
        console.error('Error parsing result from localStorage:', error);
        // fall through to URL params if parsing fails
      }
    }

    // 2. If no valid localStorage data, try to get result from URL params (direct link sharing)
    const searchParams = new URLSearchParams(window.location.search);
    const roleIdFromUrl = searchParams.get('role');
    const scoresFromUrl = searchParams.get('scores'); // New: Get scores from URL if available

    if (roleIdFromUrl) {
      // Reconstruct result from role ID
      const isLegacyId = Object.values(ROLES).some((r) => r.id === roleIdFromUrl);
      const roleData = isLegacyId
        ? Object.values(ROLES).find((r) => r.id === roleIdFromUrl)
        : Object.values(ROLES).find((r) => r.id === 'king_of_action'); // Default fallback

      if (roleData) {
        let elementsData: Record<Element, number>;
        let subMetricsData: Record<SubMetric, number>;

        if (scoresFromUrl) {
          try {
            // Parse scores from URL: e.g., "20,20,20,20,20|20,20,20"
            const [elemScores, subScores] = scoresFromUrl.split('|');
            const [re, wv, md, th, sf] = elemScores.split(',').map(Number);
            const [sa, si, inn] = subScores.split(',').map(Number);

            elementsData = {
              red_eagle: re || 20,
              wind_voice: wv || 20,
              mystic_deer: md || 20,
              thunder_horn: th || 20,
              star_fox: sf || 20,
            };
            subMetricsData = {
              self_awakening: sa || 20,
              social_impact: si || 20,
              innovation: inn || 20,
            };
          } catch (e) {
            console.error('Error parsing scores from URL', e);
            // Fallback if parsing fails
            elementsData = { red_eagle: 20, wind_voice: 20, mystic_deer: 20, thunder_horn: 20, star_fox: 20 };
            elementsData[roleData.element] = 40;
            subMetricsData = { self_awakening: 20, social_impact: 20, innovation: 20 };
            subMetricsData[roleData.primary_subdimension] = 40;
          }
        } else {
          // Fallback if no scores provided (legacy links)
          elementsData = { red_eagle: 20, wind_voice: 20, mystic_deer: 20, thunder_horn: 20, star_fox: 20 };
          elementsData[roleData.element] = 40;
          subMetricsData = { self_awakening: 20, social_impact: 20, innovation: 20 };
          subMetricsData[roleData.primary_subdimension] = 40;
        }

        setResult({
          roleId: roleIdFromUrl, // Keep the ID from URL
          originalRoleId: roleData.id,
          roleName: roleData.name,
          blessing: roleData.blessing,
          dominantElement: roleData.element,
          dominantSubMetric: roleData.primary_subdimension,
          elements: elementsData,
          subMetrics: subMetricsData,
          icon: roleData.icon,
        });
        return;
      }
    }

    // 3. No result found, redirect to home/quiz
    setLocation('/');
  }, [setLocation]);

  // Audio playback function
  const playElementSound = (element: Element) => {
    if (isMuted) return;

    // Don't replay the same sound if it's already playing or was just played
    if (lastPlayedElementRef.current === element) return;

    const soundPath = `/sounds/${element}.wav`;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(soundPath);
    audio.volume = 0.5;
    audioRef.current = audio;

    audio.play().catch(e => console.log("Audio play failed (user interaction needed first):", e));
    lastPlayedElementRef.current = element;
  };

  // Touch handling logic
  const getAngle = (clientX: number, clientY: number) => {
    if (!circleRef.current) return 0;
    const rect = circleRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
  };

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setStartAngle(getAngle(clientX, clientY));
    setStartRotation(rotation);

    // Stop inertia animation
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const currentAngle = getAngle(clientX, clientY);
    const delta = currentAngle - startAngle;

    const newRotation = startRotation + delta;
    setRotation(newRotation);

    // Calculate velocity
    velocityRef.current = newRotation - lastRotationRef.current;
    lastRotationRef.current = newRotation;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);

    // Apply inertia
    const applyInertia = () => {
      if (Math.abs(velocityRef.current) > 0.1) {
        velocityRef.current *= 0.95; // Friction
        setRotation(prev => prev + velocityRef.current);
        animationFrameRef.current = requestAnimationFrame(applyInertia);
      } else {
        animationFrameRef.current = null;
      }
    };
    applyInertia();
  };

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t.result.generating}</p>
        </div>
      </div>
    );
  }

  // 五大元素雷達圖數據
  const elementRadarData = [
    { name: '赤鷹 (Red Eagle)', value: result.elements.red_eagle, fullMark: 45 },
    { name: '風語 (Wind Voice)', value: result.elements.wind_voice, fullMark: 45 },
    { name: '玄鹿 (Mystic Deer)', value: result.elements.mystic_deer, fullMark: 45 },
    { name: '雷角 (Thunder Horn)', value: result.elements.thunder_horn, fullMark: 45 },
    { name: '星狐 (Star Fox)', value: result.elements.star_fox, fullMark: 45 },
  ];

  // 下載結果為圖片
  const handleDownload = async () => {
    if (!resultCardRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: '#ffffff', // Use hex color instead of CSS variable to avoid oklab error
        scale: 2,
        useCORS: true, // Important for loading images
        allowTaint: true,
        ignoreElements: (element) => {
          // Ignore elements that might cause issues if needed
          return false;
        }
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

  // 複製分享連結 - Include scores in URL
  const handleCopyLink = () => {
    // Encode scores: re,wv,md,th,sf|sa,si,inn
    const elemScores = [
      result.elements.red_eagle,
      result.elements.wind_voice,
      result.elements.mystic_deer,
      result.elements.thunder_horn,
      result.elements.star_fox
    ].join(',');

    const subScores = [
      result.subMetrics.self_awakening,
      result.subMetrics.social_impact,
      result.subMetrics.innovation
    ].join(',');

    const scoresParam = `${elemScores}|${subScores}`;
    const url = `${window.location.origin}/result?role=${result.roleId}&scores=${scoresParam}`;

    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 圓環上的角色列表 (依據五大元素軸線排列，每元素4個角色)
  // 順序：赤鷹(上) -> 風語(右上) -> 玄鹿(右下) -> 星狐(左下) -> 雷角(左上)
  const circularRoles = [
    // 1. 赤鷹 Red Eagle (Top)
    'king_of_action', 'challenger', 'inventor', 'soul_navigator',
    // 2. 風語 Wind Voice (Top-Right)
    'resonator', 'connector', 'empathic_guide', 'sensory_traveler',
    // 3. 玄鹿 Mystic Deer (Bottom-Right)
    'emotional_soother', 'protector', 'spiritual_anchor', 'family_mission',
    // 4. 星狐 Star Fox (Bottom-Left)
    'spiritual_mentor', 'explorer', 'innovator', 'stabilizer',
    // 5. 雷角 Thunder Horn (Top-Left)
    'soul_traveler', 'creative_expressor', 'transformer', 'change_maker'
  ];

  return (
    <div className="min-h-screen bg-background pb-20 overflow-x-hidden">
      {/* Audio Control */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 right-4 z-50 bg-background/80 backdrop-blur-sm shadow-sm rounded-full"
        onClick={() => setIsMuted(!isMuted)}
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </Button>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2 font-serif">{t.result.title}</h1>
          <p className="text-muted-foreground">{t.result.subtitle}</p>
        </div>

        {/* Main Result Card */}
        <div ref={resultCardRef} className="bg-white p-1 rounded-xl mb-8">
          <Card className="border-none shadow-xl overflow-hidden bg-gradient-to-br from-background to-secondary/20">
            <CardContent className="p-0 relative">
              {/* Background Decoration */}
              <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>

              {/* Circular Layout Container */}
              <div className="relative w-full aspect-square max-w-[600px] mx-auto mt-8 mb-12">
                {/* Center Radar Chart */}
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <div className="w-[60%] h-[60%] flex items-center justify-center">
                    <DynamicConcentricRadar
                      data={elementRadarData}
                      subMetrics={result.subMetrics}
                      pure={true}
                    />
                  </div>
                </div>

                {/* Fixed Circle of Archetypes (No Rotation) */}
                <div
                  className="absolute inset-0 z-10 pointer-events-none"
                >
                  {circularRoles.map((roleId, index) => {
                    const role = ROLES[roleId as RoleId];
                    const totalRoles = circularRoles.length;
                    const angleStep = 360 / totalRoles;
                    // Adjust angle so first item is at top (270 degrees or -90 degrees)
                    // Index 0 is at -90 degrees (top)
                    const angle = index * angleStep - 90;
                    const radian = (angle * Math.PI) / 180;

                    // Radius for positioning icons (42% of container width)
                    const radius = 42;
                    const x = 50 + radius * Math.cos(radian);
                    const y = 50 + radius * Math.sin(radian);

                    // Dynamic Styling Logic
                    // 1. Calculate relative score opacity/scale
                    const roleScores = result.roleScores || {};
                    const score = roleScores[role.id] || 0;
                    // Find max score to normalize (fallback to 20 if no scores)
                    const maxScore = Object.values(roleScores).length > 0
                      ? Math.max(...(Object.values(roleScores) as number[]))
                      : 20;

                    const normalizedScore = maxScore > 0 ? score / maxScore : 0;

                    // Is this the primary result role?
                    const isResultRole = role.id === result.originalRoleId;

                    // Base styles
                    // If isResultRole, force max visibility. Otherwise use score.
                    // If no roleScores available (legacy), fallback to simple active/inactive.
                    const hasScores = Object.keys(roleScores).length > 0;

                    const opacity = isResultRole ? 1 : (hasScores ? 0.3 + (normalizedScore * 0.7) : 0.4);
                    const scale = isResultRole ? 1.3 : (hasScores ? 0.7 + (normalizedScore * 0.4) : 0.8);
                    const zIndex = isResultRole ? 30 : (Math.round(normalizedScore * 10) + 10);

                    return (
                      <div
                        key={role.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-all duration-700 ease-out pointer-events-auto cursor-pointer group"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          opacity: opacity,
                          transform: `translate(-50%, -50%) scale(${scale})`,
                          zIndex: zIndex
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          playElementSound(role.element);
                        }}
                      >
                        <div className={`relative rounded-full overflow-hidden border-2 shadow-sm transition-all duration-300 ${isResultRole ? 'border-primary shadow-primary/40 ring-4 ring-primary/20' : 'border-white/80 group-hover:border-primary/60 group-hover:shadow-md'}`}>
                          <img
                            src={role.icon}
                            alt={role.name}
                            className="w-10 h-10 md:w-12 md:h-12 object-cover"
                            onError={(e) => {
                              e.currentTarget.src = `https://api.dicebear.com/7.x/identicon/svg?seed=${role.id}`;
                            }}
                          />
                        </div>
                        {/* Show label if score is high enough or hovered */}
                        <span className={`mt-1 text-[10px] font-medium text-center whitespace-nowrap px-1.5 py-0.5 rounded-full backdrop-blur-sm transition-opacity duration-300 ${isResultRole ? 'text-primary bg-primary/10 font-bold' : 'text-gray-600 bg-white/50 opacity-0 group-hover:opacity-100'}`}>
                          {role.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 text-sm mb-8 relative z-20 mt-[-20px]">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border-2 border-red-500 rounded"></div>
                  <span>五大元素</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
                  <span>三大子維度</span>
                </div>
              </div>

              {/* Result Details */}
              <div className="px-6 pb-8 text-center relative z-20 mt-[-20px]">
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
                      <span>{ELEMENT_NAMES[result.dominantElement as Element]?.emoji}</span>
                      <span>{ELEMENT_NAMES[result.dominantElement as Element]?.chinese}</span>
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
                      {SUBDIMENSION_NAMES[result.dominantSubMetric as SubMetric]?.chinese}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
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
        </div>

        {/* Redesigned Secondary Content Area (Figure 2) */}
        <div className="w-full max-w-4xl mx-auto space-y-8">

          {/* 1. 靈魂天賦卡 (Soul Talent Card) */}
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
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(result.subMetrics.self_awakening / 45) * 100}%` }}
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
                    <div
                      className="h-full bg-purple-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(result.subMetrics.social_impact / 45) * 100}%` }}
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
                    <div
                      className="h-full bg-pink-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(result.subMetrics.innovation / 45) * 100}%` }}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {getInnovationAdvice(result.subMetrics.innovation)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. 元素能量分佈 (Element Distribution) */}
          <Card className="overflow-hidden border-none shadow-lg">
            <CardHeader className="bg-gray-50 border-b pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center text-xs">🔥</div>
                {t.result.elementDistribution || "五大元素能量分佈"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                {elementRadarData.map((item) => (
                  <div key={item.name} className="flex flex-col items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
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
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 20}
                          strokeDashoffset={2 * Math.PI * 20 * (1 - item.value / 45)}
                          className="text-primary transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <span className="absolute text-xs font-bold">{Math.round(item.value)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
