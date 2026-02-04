import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Download, Copy, Check, Heart } from "lucide-react";
import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { DualConcentricRadar } from "./DualConcentricRadar";
import { Element, SubMetric, ROLES, RoleId } from "@/lib/soulData";

interface CompatibilityShareCardProps {
  user1Result: {
    roleId: string;
    roleName: string;
    image: string;
    elements: Record<Element, number>;
    subMetrics: Record<SubMetric, number>;
    originalRoleId: RoleId;
  };
  user2Result: {
    roleId: string;
    roleName: string;
    image: string;
    elements: Record<Element, number>;
    subMetrics: Record<SubMetric, number>;
    originalRoleId: RoleId;
  };
  compatibility: {
    score: number;
    title: string;
    description: string;
    tags: string[];
  };
  onClose: () => void;
}

export function CompatibilityShareCard({ user1Result, user2Result, compatibility, onClose }: CompatibilityShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `soul-compatibility-${user1Result.roleId}-${user2Result.roleId}.png`;
      link.click();
    } catch (error) {
      console.error('Error downloading image:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex flex-col items-center">
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
        onClick={onClose}
      >
        <X className="w-6 h-6" />
      </Button>

      <div ref={cardRef} className="bg-white rounded-xl overflow-hidden shadow-2xl w-full max-w-[400px]">
        {/* Header with Compatibility Score */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay"></div>
          <div className="relative z-10">
            <h3 className="text-lg font-medium opacity-90 mb-1">靈魂契合度</h3>
            <div className="text-6xl font-bold font-serif mb-2">{compatibility.score}%</div>
            <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold tracking-wider">
              {compatibility.title}
            </div>
          </div>
        </div>

        <CardContent className="p-6 space-y-6">
          {/* Dual Radar Chart */}
          <div className="w-full aspect-square max-w-[280px] mx-auto relative">
            <DualConcentricRadar 
              data1={Object.entries(user1Result.elements).map(([key, value]) => ({ name: key, value, fullMark: 45 }))}
              data2={Object.entries(user2Result.elements).map(([key, value]) => ({ name: key, value, fullMark: 45 }))}
              subMetrics1={user1Result.subMetrics}
              subMetrics2={user2Result.subMetrics}
              roleId1={user1Result.originalRoleId}
              roleId2={user2Result.originalRoleId}
            />
          </div>

          {/* Users Comparison */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col items-center text-center w-1/3">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-500 mb-2 shadow-md">
                <img src={user1Result.image} alt={user1Result.roleName} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-bold text-purple-700 truncate w-full">{user1Result.roleName}</span>
              <span className="text-[10px] text-muted-foreground font-mono truncate w-full">{user1Result.roleId}</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="w-full h-[1px] bg-gradient-to-r from-purple-200 via-pink-400 to-pink-200 mb-2"></div>
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500 animate-pulse" />
            </div>

            <div className="flex flex-col items-center text-center w-1/3">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-pink-500 mb-2 shadow-md">
                <img src={user2Result.image} alt={user2Result.roleName} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-bold text-pink-700 truncate w-full">{user2Result.roleName}</span>
              <span className="text-[10px] text-muted-foreground font-mono truncate w-full">{user2Result.roleId}</span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-secondary/30 p-4 rounded-lg text-center">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {compatibility.description}
            </p>
          </div>

          {/* Footer */}
          <div className="text-center pt-2 border-t border-border/50">
            <p className="text-xs text-muted-foreground font-medium tracking-widest uppercase">
              SOUL INDUSTRY TRENDS
            </p>
            <p className="text-[10px] text-muted-foreground/60 mt-1">
              探索你的靈魂原力與產業趨勢
            </p>
          </div>
        </CardContent>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 w-full max-w-[400px]">
        <Button className="flex-1 gap-2 bg-white text-black hover:bg-white/90" onClick={handleDownload} disabled={isDownloading}>
          {isDownloading ? <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" /> : <Download className="w-4 h-4" />}
          下載卡片
        </Button>
        <Button className="flex-1 gap-2 bg-white text-black hover:bg-white/90" onClick={handleCopyLink}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "已複製" : "複製連結"}
        </Button>
      </div>
    </div>
  );
}
