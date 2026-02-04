import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Button } from "@/components/ui/button";
import { Download, Instagram, Layout } from "lucide-react";

interface ShareCardProps {
  result: any; // Using any to match the flexible result structure
  onClose: () => void;
}

type CardFormat = 'story' | 'square';

export function ShareCard({ result, onClose }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [format, setFormat] = useState<CardFormat>('story');

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2, // Higher resolution
        backgroundColor: null,
        useCORS: true, // Enable cross-origin images
        allowTaint: true,
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `soul-passport-${result.roleName}-${format}.png`;
      link.click();
    } catch (error) {
      console.error("Failed to generate image:", error);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Format Toggle */}
      <div className="flex bg-secondary/50 p-1 rounded-full">
        <button
          onClick={() => setFormat('story')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
            format === 'story' 
              ? 'bg-white text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Instagram className="w-4 h-4" />
          IG 限動 (9:16)
        </button>
        <button
          onClick={() => setFormat('square')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
            format === 'square' 
              ? 'bg-white text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Layout className="w-4 h-4" />
          正方形 (1:1)
        </button>
      </div>

      {/* The Card to be Captured */}
      <div 
        ref={cardRef}
        className={`relative overflow-hidden shadow-2xl rounded-3xl border border-white/50 transition-all duration-300 bg-[#fdfbf7]`}
        style={{ 
          width: format === 'story' ? '320px' : '320px',
          height: format === 'story' ? '568px' : '320px',
          fontFamily: 'serif' 
        }}
      >
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-200/30 to-transparent rounded-full blur-3xl -ml-16 -mb-16"></div>
        
        {/* Content Container */}
        <div className="relative z-10 h-full flex flex-col p-6 justify-between">
          {/* Header */}
          <div className="text-center space-y-1">
            <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-white/50 backdrop-blur-sm text-[10px] tracking-widest uppercase text-primary/80 font-sans">
              Soul Passport
            </div>
            {format === 'story' && (
              <h3 className="text-xs text-muted-foreground font-sans tracking-wide">靈魂根源測驗</h3>
            )}
          </div>

          {/* Main Visual Area */}
          <div className={`flex-1 flex flex-col items-center justify-center gap-4 ${format === 'square' ? 'my-2' : 'my-4'}`}>
            <div className={`relative rounded-full bg-white shadow-inner flex items-center justify-center border-4 border-white/50 overflow-hidden ${
              format === 'story' ? 'w-40 h-40' : 'w-28 h-28'
            }`}>
              {/* Role Image */}
              {result.icon ? (
                <img 
                  src={result.icon} 
                  alt={result.roleName} 
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="text-4xl animate-pulse">✨</div>
              )}
            </div>
            
            <div className="text-center space-y-1">
              <h2 className={`font-bold text-foreground bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 ${
                format === 'story' ? 'text-3xl' : 'text-2xl'
              }`}>
                {result.roleName}
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="text-[10px] px-2 py-0.5 bg-white/60 rounded-md text-muted-foreground border border-white/40">
                  #{result.dominantElement}
                </span>
              </div>
            </div>
          </div>

          {/* Description - Only show full description in story mode */}
          {format === 'story' && (
            <div className="bg-white/40 backdrop-blur-sm p-4 rounded-xl border border-white/50 mb-4">
              <p className="text-sm text-foreground/80 text-center leading-relaxed italic line-clamp-4">
                "{result.blessing}"
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-primary/10">
            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground font-sans">ID: {result.roleId}</span>
              <span className="text-[10px] font-bold text-primary font-sans">soul-trends.ai</span>
            </div>
            <div className="flex items-center gap-2">
              {/* QR Code Placeholder */}
              <div className="w-8 h-8 bg-white p-0.5 rounded shadow-sm">
                <div className="w-full h-full bg-foreground/10 flex items-center justify-center text-[6px] text-center leading-none">QR</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={handleDownload} className="rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-r from-primary to-purple-600 text-white border-none">
          <Download className="w-4 h-4 mr-2" />
          下載{format === 'story' ? '限動' : '方形'}卡片
        </Button>
      </div>
    </div>
  );
}
