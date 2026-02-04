import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RefreshCw, Volume2, VolumeX } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

// 20 Archetypes Data (1-20)
const archetypes = [
  // Top (Red Eagle)
  { id: '1', name: '王者行動', element: 'red-eagle', image: '/images/archetypes/1.png' },
  { id: '2', name: '挑戰者', element: 'red-eagle', image: '/images/archetypes/2.png' },
  { id: '3', name: '靈魂旅人', element: 'red-eagle', image: '/images/archetypes/3.png' },
  { id: '4', name: '創意表達', element: 'red-eagle', image: '/images/archetypes/4.png' },
  // Right (Wind Whisper)
  { id: '5', name: '共鳴者', element: 'wind-whisper', image: '/images/archetypes/5.png' },
  { id: '6', name: '連結協調', element: 'wind-whisper', image: '/images/archetypes/6.png' },
  { id: '7', name: '情感安撫', element: 'wind-whisper', image: '/images/archetypes/7.png' },
  { id: '8', name: '心靈依歸', element: 'wind-whisper', image: '/images/archetypes/8.png' },
  // Bottom Right (Mystic Deer)
  { id: '9', name: '庇護者', element: 'mystic-deer', image: '/images/archetypes/9.png' },
  { id: '10', name: '家族使命', element: 'mystic-deer', image: '/images/archetypes/10.png' },
  { id: '11', name: '共感指引', element: 'mystic-deer', image: '/images/archetypes/11.png' },
  { id: '12', name: '精神導師', element: 'mystic-deer', image: '/images/archetypes/12.png' },
  // Bottom Left (Star Fox)
  { id: '13', name: '安定者', element: 'star-fox', image: '/images/archetypes/13.png' },
  { id: '14', name: '感知旅行', element: 'star-fox', image: '/images/archetypes/14.png' },
  { id: '15', name: '探索者', element: 'star-fox', image: '/images/archetypes/15.png' },
  { id: '16', name: '蛻變者', element: 'star-fox', image: '/images/archetypes/16.png' },
  // Left (Thunder Horn)
  { id: '17', name: '變革者', element: 'thunder-horn', image: '/images/archetypes/17.png' },
  { id: '18', name: '開創者', element: 'thunder-horn', image: '/images/archetypes/18.png' },
  { id: '19', name: '發明者', element: 'thunder-horn', image: '/images/archetypes/19.png' },
  { id: '20', name: '靈魂領航', element: 'thunder-horn', image: '/images/archetypes/20.png' },
];

// Twin Soul Opposition Pairs (10 Pairs)
const twinSoulPairs = {
  '1': '13', '2': '10', '3': '16', '4': '12', '5': '15', 
  '6': '18', '7': '19', '8': '20', '9': '17', '11': '14',
  '13': '1', '10': '2', '16': '3', '12': '4', '15': '5', 
  '18': '6', '19': '7', '20': '8', '17': '9', '14': '11'
};

// 45 Questions
const questions = [
  { id: 1, text: "面對未知挑戰時，你更傾向於？", options: [{ text: "立即採取行動，邊做邊修正", target: '1' }, { text: "先制定周詳計畫，確保安全", target: '13' }] },
  { id: 2, text: "在團隊合作中，你通常是？", options: [{ text: "發號施令的領導者", target: '1' }, { text: "默默支持的守護者", target: '9' }] },
  { id: 3, text: "你認為成功的定義是？", options: [{ text: "突破現狀，創造新局", target: '2' }, { text: "維護傳統，傳承價值", target: '10' }] },
  { id: 4, text: "當朋友遇到困難，你會？", options: [{ text: "提供具體的解決方案", target: '19' }, { text: "給予情感上的支持與陪伴", target: '7' }] },
  { id: 5, text: "你喜歡的旅行方式是？", options: [{ text: "沒有目的地的隨性流浪", target: '3' }, { text: "行程規劃完善的深度導覽", target: '14' }] },
  { id: 6, text: "對於規則，你的態度是？", options: [{ text: "規則是用來打破的", target: '17' }, { text: "規則是為了保護大家", target: '9' }] },
  { id: 7, text: "你更擅長？", options: [{ text: "公開演講與表達", target: '4' }, { text: "一對一的深度對談", target: '12' }] },
  { id: 8, text: "在社交場合中，你通常？", options: [{ text: "主動認識新朋友", target: '6' }, { text: "只跟熟識的朋友聊天", target: '13' }] },
  { id: 9, text: "你做決定的依據通常是？", options: [{ text: "直覺與感受", target: '11' }, { text: "邏輯與數據", target: '15' }] },
  { id: 10, text: "你更喜歡哪種工作環境？", options: [{ text: "充滿競爭與挑戰", target: '2' }, { text: "和諧共處，像家一樣", target: '10' }] },
  { id: 11, text: "對於未來，你更看重？", options: [{ text: "無限的可能性", target: '20' }, { text: "穩定的安全感", target: '8' }] },
  { id: 12, text: "當意見不合時，你會？", options: [{ text: "據理力爭，堅持己見", target: '1' }, { text: "尋求妥協，以和為貴", target: '6' }] },
  { id: 13, text: "你認為什麼更重要？", options: [{ text: "個人的自由與獨立", target: '3' }, { text: "群體的歸屬與連結", target: '10' }] },
  { id: 14, text: "面對壓力，你的反應是？", options: [{ text: "將壓力轉化為動力", target: '17' }, { text: "尋求放鬆與療癒", target: '7' }] },
  { id: 15, text: "你更喜歡哪種藝術形式？", options: [{ text: "前衛大膽的現代藝術", target: '4' }, { text: "經典優雅的傳統藝術", target: '12' }] },
  { id: 16, text: "你如何看待改變？", options: [{ text: "改變是進步的動力", target: '18' }, { text: "改變帶來不必要的風險", target: '13' }] },
  { id: 17, text: "你更傾向於相信？", options: [{ text: "科學實證", target: '19' }, { text: "神秘力量", target: '11' }] },
  { id: 18, text: "在一段關係中，你更看重？", options: [{ text: "激情與火花", target: '5' }, { text: "承諾與責任", target: '10' }] },
  { id: 19, text: "你認為領導者應該？", options: [{ text: "強勢果斷", target: '1' }, { text: "謙卑服務", target: '12' }] },
  { id: 20, text: "你更喜歡哪種學習方式？", options: [{ text: "從實作中學習", target: '15' }, { text: "閱讀與思考", target: '14' }] },
  { id: 21, text: "對於金錢，你的態度是？", options: [{ text: "金錢是實現夢想的工具", target: '18' }, { text: "金錢是安全感的來源", target: '8' }] },
  { id: 22, text: "你更喜歡跟誰相處？", options: [{ text: "充滿創意的人", target: '4' }, { text: "腳踏實地的人", target: '13' }] },
  { id: 23, text: "當你感到迷惘時，你會？", options: [{ text: "向外尋求指引", target: '12' }, { text: "向內探索自我", target: '11' }] },
  { id: 24, text: "你認為世界需要更多？", options: [{ text: "創新與科技", target: '19' }, { text: "愛與關懷", target: '7' }] },
  { id: 25, text: "你更喜歡哪種故事？", options: [{ text: "英雄冒險的史詩", target: '2' }, { text: "溫馨感人的小品", target: '8' }] },
  { id: 26, text: "對於傳統習俗，你會？", options: [{ text: "質疑並試圖改變", target: '17' }, { text: "尊重並樂於傳承", target: '10' }] },
  { id: 27, text: "你更擅長處理？", options: [{ text: "複雜的抽象概念", target: '20' }, { text: "具體的人際關係", target: '6' }] },
  { id: 28, text: "你認為人生是一場？", options: [{ text: "戰鬥", target: '2' }, { text: "旅行", target: '3' }] },
  { id: 29, text: "你更喜歡哪種天氣？", options: [{ text: "狂風暴雨的震撼", target: '17' }, { text: "風和日麗的寧靜", target: '8' }] },
  { id: 30, text: "在派對上，你通常？", options: [{ text: "成為眾人的焦點", target: '5' }, { text: "在角落觀察大家", target: '14' }] },
  { id: 31, text: "你更看重朋友的？", options: [{ text: "才華與能力", target: '18' }, { text: "忠誠與可靠", target: '9' }] },
  { id: 32, text: "面對批評，你會？", options: [{ text: "反擊並證明自己", target: '2' }, { text: "虛心接受並改進", target: '16' }] },
  { id: 33, text: "你更喜歡哪種顏色？", options: [{ text: "熱情的紅色", target: '1' }, { text: "冷靜的藍色", target: '15' }] },
  { id: 34, text: "你認為真理掌握在？", options: [{ text: "少數人手中", target: '20' }, { text: "大眾的共識裡", target: '6' }] },
  { id: 35, text: "你更喜歡哪種動物？", options: [{ text: "翱翔天際的老鷹", target: '1' }, { text: "優雅神秘的鹿", target: '11' }] },
  { id: 36, text: "你認為時間是？", options: [{ text: "金錢", target: '18' }, { text: "生命", target: '7' }] },
  { id: 37, text: "你更傾向於？", options: [{ text: "規劃未來", target: '20' }, { text: "活在當下", target: '5' }] },
  { id: 38, text: "你認為最偉大的力量是？", options: [{ text: "創造力", target: '19' }, { text: "包容力", target: '9' }] },
  { id: 39, text: "你更喜歡哪種音樂？", options: [{ text: "節奏強烈的搖滾", target: '17' }, { text: "旋律優美的古典", target: '12' }] },
  { id: 40, text: "你認為幸福來自？", options: [{ text: "成就感", target: '1' }, { text: "歸屬感", target: '10' }] },
  { id: 41, text: "你更擅長？", options: [{ text: "發現問題", target: '15' }, { text: "解決衝突", target: '6' }] },
  { id: 42, text: "你認為命運是？", options: [{ text: "掌握在自己手中", target: '18' }, { text: "冥冥之中自有安排", target: '11' }] },
  { id: 43, text: "你更喜歡哪種風景？", options: [{ text: "壯麗的高山", target: '2' }, { text: "遼闊的大海", target: '3' }] },
  { id: 44, text: "你認為智慧來自？", options: [{ text: "經驗的累積", target: '14' }, { text: "靈感的啟發", target: '4' }] },
  { id: 45, text: "最後，你相信？", options: [{ text: "人定勝天", target: '19' }, { text: "天人合一", target: '8' }] },
];

interface QuizProps {
  onComplete: (result: any) => void;
  onClose: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, onClose }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initialScores: Record<string, number> = {};
    for (let i = 1; i <= 20; i++) {
      initialScores[i.toString()] = 0;
    }
    return initialScores;
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const { t } = useLanguage();
  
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
      clickSfxRef.current.play().catch(() => {});
    }
  };

  const handleAnswer = (selectedTarget: string | null) => {
    playClick();
    const newScores = { ...scores };
    
    if (selectedTarget) {
      newScores[selectedTarget] += 2;
      const currentQuestion = questions[currentQ];
      const unselectedOption = currentQuestion.options.find(opt => opt.target !== selectedTarget);
      
      if (unselectedOption) {
        const rejectedTarget = unselectedOption.target;
        const twinOfRejected = twinSoulPairs[rejectedTarget as keyof typeof twinSoulPairs];
        if (twinOfRejected) {
          newScores[twinOfRejected] += 1; 
        }
      }
    }

    setScores(newScores);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      finishQuiz(newScores);
    }
  };

  const finishQuiz = (finalScores: Record<string, number>) => {
    setIsAnalyzing(true);
    
    let maxScore = -1;
    let maxArchetypeId = '1';
    
    Object.entries(finalScores).forEach(([id, score]) => {
      if (score > maxScore) {
        maxScore = score;
        maxArchetypeId = id;
      } else if (score === maxScore) {
        if (Math.random() > 0.5) {
          maxArchetypeId = id;
        }
      }
    });

    const result = archetypes.find(a => a.id === maxArchetypeId);

    setTimeout(() => {
      if (revealSfxRef.current && !isMuted) {
        revealSfxRef.current.play().catch(() => {});
      }
      onComplete(result);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-2xl"
      >
        <GlassCard className="relative overflow-hidden min-h-[500px] flex flex-col justify-center border-white/20 shadow-2xl">
          {/* Controls */}
          <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
            <button 
              onClick={toggleMute}
              className="text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <button 
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          {isAnalyzing ? (
            <div className="text-center py-12 relative z-10">
              <div className="relative w-32 h-32 mx-auto mb-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-primary/30 border-t-primary rounded-full"
                />
                <motion.div
                  animate={{ rotate: -180 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 border-4 border-purple-400/30 border-b-purple-400 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw className="w-10 h-10 text-white/80 animate-spin" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">{t.quiz.analyzing}</h3>
              <p className="text-white/60">{t.quiz.analyzingSub}</p>
            </div>
          ) : (
            <div className="p-8 md:p-12 relative z-10">
              <div className="mb-8 flex justify-between items-center">
                <span className="text-sm font-medium text-white/60 tracking-widest">QUESTION {currentQ + 1} / {questions.length}</span>
                <span className="text-sm font-medium text-white/60">{Math.round(((currentQ + 1) / questions.length) * 100)}%</span>
              </div>
              
              <div className="w-full bg-white/10 h-1 rounded-full mb-12 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary to-purple-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white text-center mb-12 leading-relaxed">
                {questions[currentQ].text}
              </h3>

              <div className="space-y-4">
                {questions[currentQ].options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option.target)}
                    className="w-full p-6 rounded-xl border border-white/20 bg-white/5 text-left transition-all group hover:border-primary/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-white/90 font-medium">{option.text}</span>
                      <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.button>
                ))}
                
                {/* Neutral Option */}
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(null)}
                  className="w-full p-4 rounded-xl border border-white/10 bg-transparent text-center transition-all hover:border-white/30 mt-4"
                >
                  <span className="text-base text-white/50 font-medium">兩者皆是 / 很難選擇</span>
                </motion.button>
              </div>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default Quiz;
