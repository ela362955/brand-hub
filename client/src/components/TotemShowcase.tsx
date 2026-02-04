import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Lock, Sparkles } from 'lucide-react';
import Quiz from './Quiz';

const totems = [
  {
    id: 'red-eagle',
    name: '赤鷹 (Red Eagle)',
    image: '/images/totems/red-eagle.png',
    desc: '象徵遠見與行動力，引領產業突破現狀。',
    color: 'text-red-400',
    bg: 'bg-red-100/30',
    position: { top: '22%', left: '50%' } // Top (Red Eagle) - Adjusted for new map
  },
  {
    id: 'wind-whisper',
    name: '風語 (Wind Whisper)',
    image: '/images/totems/wind-whisper.png',
    desc: '象徵溝通與傳播，連結社群與資訊流動。',
    color: 'text-blue-400',
    bg: 'bg-blue-100/30',
    position: { top: '42%', left: '78%' } // Right Top (Wind Whisper)
  },
  {
    id: 'mystic-deer',
    name: '玄鹿 (Mystic Deer)',
    image: '/images/totems/mystic-deer.png',
    desc: '象徵靈性與直覺，探索深層的內在需求。',
    color: 'text-emerald-400',
    bg: 'bg-emerald-100/30',
    position: { top: '75%', left: '68%' } // Right Bottom (Mystic Deer)
  },
  {
    id: 'star-fox',
    name: '星狐 (Star Fox)',
    image: '/images/totems/star-fox.png',
    desc: '象徵智慧與策略，在變局中靈活應對。',
    color: 'text-purple-400',
    bg: 'bg-purple-100/30',
    position: { top: '75%', left: '32%' } // Left Bottom (Star Fox)
  },
  {
    id: 'thunder-horn',
    name: '雷角 (Thunder Horn)',
    image: '/images/totems/thunder-horn.png',
    desc: '象徵力量與變革，打破舊有框架的震撼。',
    color: 'text-amber-400',
    bg: 'bg-amber-100/30',
    position: { top: '42%', left: '22%' } // Left Top (Thunder Horn)
  }
];

// 20 Archetypes data (Positions removed as we don't show buttons anymore)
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

const TotemShowcase = () => {
  const [activeTotem, setActiveTotem] = useState(totems[0]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [unlockedArchetype, setUnlockedArchetype] = useState<string | null>(null);

  const handleQuizComplete = (result: any) => {
    setUnlockedArchetype(result.id);
    setShowQuiz(false);
    
    // Find the parent totem for this archetype
    const parentTotem = totems.find(t => t.id === result.element);
    if (parentTotem) {
      setActiveTotem(parentTotem);
    }
  };

  return (
    <div className="py-20 relative overflow-hidden min-h-[800px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-serif font-bold mb-4"
          >
            靈魂圖騰指引
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            點擊下方按鈕開始測驗，解鎖屬於您的靈魂原型。
          </motion.p>
          
          {!unlockedArchetype && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQuiz(true)}
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 mx-auto"
            >
              <Sparkles className="w-5 h-5" />
              開始靈魂測驗
            </motion.button>
          )}
        </div>

        <div className="relative w-full max-w-[800px] aspect-square mx-auto">
          {/* Soul Map Background (Clean Version) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img 
              src="/images/soul-map-clean.png" 
              alt="Soul Map" 
              className="w-full h-full object-contain opacity-100"
            />
          </div>

          {/* 5 Main Totems Invisible Click Zones */}
          {totems.map((totem) => (
            <motion.button
              key={totem.id}
              className={cn(
                "absolute w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all duration-300 z-20",
                activeTotem.id === totem.id ? "bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.3)]" : "hover:bg-white/5"
              )}
              style={{ 
                top: totem.position.top, 
                left: totem.position.left,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => setActiveTotem(totem)}
            >
              {/* Invisible trigger area, only shows subtle glow on hover/active */}
              {activeTotem.id === totem.id && (
                <motion.div
                  layoutId="active-glow"
                  className="absolute inset-0 rounded-full border-2 border-white/30 animate-pulse"
                />
              )}
            </motion.button>
          ))}

          {/* Center Info Display */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTotem.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-64 h-64 flex flex-col items-center justify-center text-center pointer-events-none"
            >
              <div className="glass-card p-6 rounded-full bg-white/90 backdrop-blur-xl shadow-2xl border-2 border-white">
                {unlockedArchetype ? (
                  <>
                    <img 
                      src={archetypes.find(a => a.id === unlockedArchetype)?.image} 
                      alt="Unlocked Archetype" 
                      className="w-40 h-40 object-contain mb-2 drop-shadow-xl"
                    />
                    <h3 className="font-serif font-bold text-xl text-foreground">
                      {archetypes.find(a => a.id === unlockedArchetype)?.name}
                    </h3>
                    <div className="mt-2 px-4 py-1 bg-primary text-white text-sm rounded-full animate-pulse shadow-lg">
                      您的靈魂原型
                    </div>
                  </>
                ) : (
                  <>
                    <img 
                      src={activeTotem.image} 
                      alt={activeTotem.name} 
                      className="w-32 h-32 object-contain mb-2 opacity-80"
                    />
                    <h3 className="font-serif font-bold text-lg text-foreground">{activeTotem.name.split(' ')[0]}</h3>
                    <p className="text-xs text-muted-foreground mt-1">趕快測驗了解你的屬性</p>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Quiz Modal */}
      <AnimatePresence>
        {showQuiz && (
          <Quiz 
            onComplete={handleQuizComplete} 
            onClose={() => setShowQuiz(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default TotemShowcase;
