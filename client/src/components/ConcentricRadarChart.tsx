import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ConcentricRadarChartProps {
  elements: Record<string, number>;
  subMetrics: Record<string, number>;
  dominantElement: string;
}

/**
 * 多層次雷達圖組件
 * 展示五大元素（五邊形）與三大子維度（三角形）的實際數據
 */
export function ConcentricRadarChart({
  elements,
  subMetrics,
  dominantElement
}: ConcentricRadarChartProps) {
  // 五大元素雷達圖數據
  const elementRadarData = [
    { name: '🔥 Fire\n(火)', value: elements.fire, fullMark: 45 },
    { name: '💧 Water\n(水)', value: elements.water, fullMark: 45 },
    { name: '🌿 Wood\n(木)', value: elements.wood, fullMark: 45 },
    { name: '🦊 Earth\n(土)', value: elements.earth, fullMark: 45 },
    { name: '⚡ Metal\n(金)', value: elements.metal, fullMark: 45 },
  ];

  // 三大子維度雷達圖數據
  const subMetricRadarData = [
    { name: '自我覺醒\n(Awakening)', value: subMetrics.awakening, fullMark: 45 },
    { name: '社會影響\n(Social-Impact)', value: subMetrics.impact, fullMark: 45 },
    { name: '創新能力\n(Innovation)', value: subMetrics.innovation, fullMark: 45 },
  ];

  // 獲取主導元素的顏色
  const elementColors: Record<string, string> = {
    fire: '#ef4444',
    water: '#3b82f6',
    wood: '#22c55e',
    earth: '#f59e0b',
    metal: '#8b5cf6'
  };

  return (
    <div className="w-full space-y-12">
      {/* 五大元素雷達圖 */}
      <div className="bg-gradient-to-br from-white/80 to-primary/5 rounded-3xl p-8 backdrop-blur-sm border border-primary/10">
        <h3 className="font-serif text-2xl font-bold mb-2 text-center">五大元素能量分析</h3>
        <p className="text-center text-muted-foreground mb-6 text-sm">
          展示您在五大元素維度上的能量分布
        </p>
        <div className="h-[450px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={elementRadarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
              <PolarGrid stroke="var(--color-primary)" strokeOpacity={0.2} />
              <PolarAngleAxis 
                dataKey="name" 
                tick={{ fill: 'var(--color-foreground)', fontSize: 12, fontWeight: 500 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 45]} 
                tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
              />
              <Radar
                name="能量分數"
                dataKey="value"
                stroke={elementColors[dominantElement] || 'var(--color-primary)'}
                fill={elementColors[dominantElement] || 'var(--color-primary)'}
                fillOpacity={0.35}
                strokeWidth={3}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  padding: '12px'
                }}
                formatter={(value) => [`${value} / 45`, '分數']}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* 五大元素分數詳情 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
          {Object.entries(elements).map(([element, score]) => {
            const labels: Record<string, { name: string; emoji: string }> = {
              fire: { name: '火', emoji: '🔥' },
              water: { name: '水', emoji: '💧' },
              wood: { name: '木', emoji: '🌿' },
              earth: { name: '土', emoji: '🦊' },
              metal: { name: '金', emoji: '⚡' }
            };
            const label = labels[element];
            const percentage = (score / 45) * 100;

            return (
              <div key={element} className="text-center p-4 rounded-xl bg-white/50 border border-primary/10">
                <div className="text-3xl mb-2">{label.emoji}</div>
                <div className="text-sm font-medium text-muted-foreground mb-1">{label.name}</div>
                <div className="text-2xl font-bold text-foreground mb-2">{score}</div>
                <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-purple-600 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground mt-2">{percentage.toFixed(0)}%</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 三大子維度雷達圖 */}
      <div className="bg-gradient-to-br from-white/80 to-chart-3/5 rounded-3xl p-8 backdrop-blur-sm border border-chart-3/10">
        <h3 className="font-serif text-2xl font-bold mb-2 text-center">三大子維度分析</h3>
        <p className="text-center text-muted-foreground mb-6 text-sm">
          展示您在自我覺醒、社會影響與創新能力上的表現
        </p>
        <div className="h-[400px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={subMetricRadarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
              <PolarGrid stroke="var(--color-chart-3)" strokeOpacity={0.2} />
              <PolarAngleAxis 
                dataKey="name" 
                tick={{ fill: 'var(--color-foreground)', fontSize: 12, fontWeight: 500 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 45]} 
                tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }}
              />
              <Radar
                name="維度分數"
                dataKey="value"
                stroke="var(--color-chart-3)"
                fill="var(--color-chart-3)"
                fillOpacity={0.35}
                strokeWidth={3}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  padding: '12px'
                }}
                formatter={(value) => [`${value} / 45`, '分數']}
                labelStyle={{ color: 'var(--color-foreground)' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* 三大子維度分數詳情 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {Object.entries(subMetrics).map(([metric, score]) => {
            const labels: Record<string, { name: string; desc: string }> = {
              awakening: { name: '自我覺醒', desc: '內在覺知與自我認識的深度' },
              impact: { name: '社會影響', desc: '對他人與社群的正面影響力' },
              innovation: { name: '創新能力', desc: '創意思維與突破常規的傾向' }
            };
            const label = labels[metric];
            const percentage = (score / 45) * 100;

            return (
              <div key={metric} className="p-4 rounded-xl bg-white/50 border border-chart-3/10">
                <div className="font-medium text-foreground mb-1">{label.name}</div>
                <div className="text-xs text-muted-foreground mb-3">{label.desc}</div>
                <div className="text-2xl font-bold text-foreground mb-2">{score}</div>
                <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-chart-3 to-chart-4 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground mt-2">{percentage.toFixed(0)}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
