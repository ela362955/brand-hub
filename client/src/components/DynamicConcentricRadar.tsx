/**
 * 動態同心圓雷達圖組件
 * 特性：
 * - 中心：愛心無限符號 ♾️❤️ (SVG)
 * - 內層：五邊形（五大元素）- 根據分數動態調整
 * - 中層：三角形（三大子維度）- 根據分數動態調整
 * - 外層：20個手繪圖標排列（按照特定順序）
 */

import React, { useMemo, useState, useEffect } from 'react';
import { Element, SubMetric, ROLES, RoleId } from '@/lib/soulData';

interface DynamicConcentricRadarProps {
  data?: any[]; // Legacy prop support
  elements?: Record<Element, number>;
  subMetrics: Record<SubMetric, number>;
  maxScore?: number;
  width?: number;
  height?: number;
  pure?: boolean; // New prop: if true, renders only the SVG without legend or wrapper styling
}

export function DynamicConcentricRadar({
  data, // Legacy prop
  elements,
  subMetrics,
  maxScore = 45,
  width,
  height,
  pure = false
}: DynamicConcentricRadarProps) {
  // Fallback for legacy data prop if elements is missing
  const effectiveElements = elements || (data ? {
    red_eagle: data.find((d: any) => d.name.includes('Red Eagle'))?.value || 0,
    wind_voice: data.find((d: any) => d.name.includes('Wind Voice'))?.value || 0,
    mystic_deer: data.find((d: any) => d.name.includes('Mystic Deer'))?.value || 0,
    thunder_horn: data.find((d: any) => d.name.includes('Thunder Horn'))?.value || 0,
    star_fox: data.find((d: any) => d.name.includes('Star Fox'))?.value || 0,
  } : { red_eagle: 0, wind_voice: 0, mystic_deer: 0, thunder_horn: 0, star_fox: 0 });

  // 元素順序（五邊形頂點）- 調整順序：赤鷹(上) -> 風語(右上) -> 玄鹿(右下) -> 星狐(左下) -> 雷角(左上)
  const elementOrder: Element[] = ['red_eagle', 'wind_voice', 'mystic_deer', 'star_fox', 'thunder_horn'];

  // 子維度順序（三角形頂點）
  const subMetricOrder: SubMetric[] = ['self_awakening', 'social_impact', 'innovation'];

  // 20個角色圖標順序（按照圖二的順序）
  const archetypeOrder: RoleId[] = [
    'king_of_action', 'inventor', 'challenger', 'family_mission',
    'resonator', 'creative_expressor', 'soul_navigator', 'soul_traveler',
    'explorer', 'spiritual_mentor', 'protector', 'innovator',
    'change_maker', 'transformer', 'emotional_soother', 'spiritual_anchor',
    'empathic_guide', 'sensory_traveler', 'connector', 'stabilizer'
  ];

  // SVG參數
  const svgSize = 600;
  const center = svgSize / 2;
  const maxRadius = 180; // 稍微縮小半徑以容納外圈圖標
  const gridLayers = 5;

  // 計算五邊形頂點
  const pentagonPoints = useMemo(() => {
    return elementOrder.map((_, i) => {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const x = center + maxRadius * Math.cos(angle);
      const y = center + maxRadius * Math.sin(angle);
      return { x, y, angle };
    });
  }, []);

  // 計算三角形頂點
  const trianglePoints = useMemo(() => {
    return subMetricOrder.map((_, i) => {
      const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
      const x = center + (maxRadius * 0.7) * Math.cos(angle);
      const y = center + (maxRadius * 0.7) * Math.sin(angle);
      return { x, y, angle };
    });
  }, []);

  // 計算20個圖標位置（圓形排列）
  const archetypePositions = useMemo(() => {
    const iconRadius = maxRadius + 80;
    return archetypeOrder.map((roleId, i) => {
      const angle = (i * 2 * Math.PI) / 20 - Math.PI / 2;
      const x = center + iconRadius * Math.cos(angle);
      const y = center + iconRadius * Math.sin(angle);
      return { x, y, angle, roleId };
    });
  }, []);

  // Animation state
  const [animationProgress, setAnimationProgress] = useState(0);

  useEffect(() => {
    // Start animation on mount
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setAnimationProgress(easeProgress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, []);

  // 計算五邊形數據點（根據元素分數）
  const pentagonDataPoints = useMemo(() => {
    return elementOrder.map((element, i) => {
      const score = effectiveElements[element];
      const normalizedScore = Math.min(score / maxScore, 1);
      // Apply animation
      const animatedScore = score * animationProgress;
      const animatedNormalizedScore = normalizedScore * animationProgress;

      const radius = animatedNormalizedScore * maxRadius;
      const angle = pentagonPoints[i].angle;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y, score: Math.round(animatedScore), element };
    });
  }, [effectiveElements, maxScore, pentagonPoints, animationProgress]);

  // 計算三角形數據點（根據子維度分數）
  const triangleDataPoints = useMemo(() => {
    return subMetricOrder.map((subMetric, i) => {
      const score = subMetrics[subMetric];
      // 修正：子維度滿分應該是 75 分 (15題 * 5分)
      const subMetricMaxScore = 75;
      const normalizedScore = Math.min(score / subMetricMaxScore, 1);
      // Apply animation
      const animatedScore = score * animationProgress;
      const animatedNormalizedScore = normalizedScore * animationProgress;

      const radius = animatedNormalizedScore * (maxRadius * 0.7);
      const angle = trianglePoints[i].angle;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y, score: Math.round(animatedScore), subMetric };
    });
  }, [subMetrics, maxScore, trianglePoints, animationProgress]);

  // 生成五邊形路徑
  const pentagonPath = useMemo(() => {
    if (pentagonDataPoints.length === 0) return '';
    const points = pentagonDataPoints.map(p => `${p.x},${p.y}`).join(' ');
    return `M ${points} Z`;
  }, [pentagonDataPoints]);

  // 生成三角形路徑
  const trianglePath = useMemo(() => {
    if (triangleDataPoints.length === 0) return '';
    const points = triangleDataPoints.map(p => `${p.x},${p.y}`).join(' ');
    return `M ${points} Z`;
  }, [triangleDataPoints]);

  // 生成網格線
  const gridLines = useMemo(() => {
    const lines = [];

    // 五邊形網格
    for (let layer = 1; layer <= gridLayers; layer++) {
      const layerRadius = (layer / gridLayers) * maxRadius;
      const points = elementOrder.map((_, i) => {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const x = center + layerRadius * Math.cos(angle);
        const y = center + layerRadius * Math.sin(angle);
        return `${x},${y}`;
      });
      lines.push({
        type: 'pentagon',
        path: `M ${points.join(' ')} Z`,
        key: `pentagon-grid-${layer}`
      });
    }

    // 五邊形輻射線
    elementOrder.forEach((_, i) => {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const x1 = center;
      const y1 = center;
      const x2 = center + maxRadius * Math.cos(angle);
      const y2 = center + maxRadius * Math.sin(angle);
      lines.push({
        type: 'radial',
        path: `M ${x1},${y1} L ${x2},${y2}`,
        key: `radial-${i}`
      });
    });

    return lines;
  }, []);

  // If pure mode, return just the SVG (responsive)
  if (pure) {
    return (
      <svg
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className="w-full h-full overflow-visible"
        style={{ maxWidth: '100%', maxHeight: '100%' }}
      >
        {/* 網格線 */}
        <g stroke="#e0e0e0" strokeWidth="1" fill="none">
          {gridLines.map(line => (
            <path key={line.key} d={line.path} />
          ))}
        </g>

        {/* 三角形（三大子維度）- 藍色 */}
        <path
          d={trianglePath}
          fill="rgba(59, 130, 246, 0.2)"
          stroke="#3b82f6"
          strokeWidth="2"
        />

        {/* 五邊形（五大元素）- 紅色 */}
        <path
          d={pentagonPath}
          fill="rgba(239, 68, 68, 0.15)"
          stroke="#ef4444"
          strokeWidth="2.5"
        />

        {/* 中心愛心無限符號 (SVG) */}
        <g transform={`translate(${center}, ${center})`}>
          <foreignObject x="-32" y="-32" width="64" height="64">
            <div className="w-full h-full flex items-center justify-center">
              <img
                src="/images/infinite-heart.svg"
                alt="Soul Center"
                className="w-16 h-16 object-contain"
              />
            </div>
          </foreignObject>
        </g>

        {/* 五邊形頂點標籤 */}
        {pentagonDataPoints.map((point, i) => {
          const element = elementOrder[i];
          const elementNames: Record<Element, string> = {
            red_eagle: '赤鷹',
            wind_voice: '風語',
            mystic_deer: '玄鹿',
            thunder_horn: '雷角',
            star_fox: '星狐'
          };
          const labelRadius = maxRadius + 30;
          const labelAngle = pentagonPoints[i].angle;
          const labelX = center + labelRadius * Math.cos(labelAngle);
          const labelY = center + labelRadius * Math.sin(labelAngle);

          return (
            <g key={`element-${element}`}>
              {/* 頂點圓點 */}
              <circle cx={point.x} cy={point.y} r="4" fill="#ef4444" />
              {/* 標籤 */}
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-bold fill-gray-700"
              >
                {elementNames[element]}
              </text>
              {/* 分數 */}
              <text
                x={labelX}
                y={labelY + 12}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-gray-600"
              >
                {point.score}
              </text>
            </g>
          );
        })}

        {/* 三角形頂點標籤 */}
        {triangleDataPoints.map((point, i) => {
          const subMetric = subMetricOrder[i];
          const subMetricNames: Record<SubMetric, string> = {
            self_awakening: '自我覺醒',
            social_impact: '社會影響',
            innovation: '創新能力'
          };
          const labelRadius = (maxRadius * 0.7) + 25;
          const labelAngle = trianglePoints[i].angle;
          const labelX = center + labelRadius * Math.cos(labelAngle);
          const labelY = center + labelRadius * Math.sin(labelAngle);

          return (
            <g key={`submetric-${subMetric}`}>
              {/* 頂點圓點 */}
              <circle cx={point.x} cy={point.y} r="3" fill="#3b82f6" />
              {/* 標籤 */}
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-semibold fill-blue-600"
              >
                {subMetricNames[subMetric]}
              </text>
              {/* 分數 */}
              <text
                x={labelX}
                y={labelY + 10}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-blue-500"
              >
                {point.score}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center w-full gap-4">
      <svg
        width={svgSize}
        height={svgSize}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className="border-2 border-gray-300 rounded-lg bg-white"
      >
        {/* 網格線 */}
        <g stroke="#e0e0e0" strokeWidth="1" fill="none">
          {gridLines.map(line => (
            <path key={line.key} d={line.path} />
          ))}
        </g>

        {/* 三角形（三大子維度）- 藍色 */}
        <path
          d={trianglePath}
          fill="rgba(59, 130, 246, 0.2)"
          stroke="#3b82f6"
          strokeWidth="2"
        />

        {/* 五邊形（五大元素）- 紅色 */}
        <path
          d={pentagonPath}
          fill="rgba(239, 68, 68, 0.15)"
          stroke="#ef4444"
          strokeWidth="2.5"
        />

        {/* 中心愛心無限符號 (SVG) */}
        <g transform={`translate(${center}, ${center})`}>
          <foreignObject x="-32" y="-32" width="64" height="64">
            <div className="w-full h-full flex items-center justify-center">
              <img
                src="/images/infinite-heart.svg"
                alt="Soul Center"
                className="w-16 h-16 object-contain"
              />
            </div>
          </foreignObject>
        </g>

        {/* 五邊形頂點標籤 */}
        {pentagonDataPoints.map((point, i) => {
          const element = elementOrder[i];
          const elementNames: Record<Element, string> = {
            red_eagle: '赤鷹',
            wind_voice: '風語',
            mystic_deer: '玄鹿',
            thunder_horn: '雷角',
            star_fox: '星狐'
          };
          const labelRadius = maxRadius + 30;
          const labelAngle = pentagonPoints[i].angle;
          const labelX = center + labelRadius * Math.cos(labelAngle);
          const labelY = center + labelRadius * Math.sin(labelAngle);

          return (
            <g key={`element-${element}`}>
              {/* 頂點圓點 */}
              <circle cx={point.x} cy={point.y} r="4" fill="#ef4444" />
              {/* 標籤 */}
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-bold fill-gray-700"
              >
                {elementNames[element]}
              </text>
              {/* 分數 */}
              <text
                x={labelX}
                y={labelY + 12}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-gray-600"
              >
                {point.score}
              </text>
            </g>
          );
        })}

        {/* 三角形頂點標籤 */}
        {triangleDataPoints.map((point, i) => {
          const subMetric = subMetricOrder[i];
          const subMetricNames: Record<SubMetric, string> = {
            self_awakening: '自我覺醒',
            social_impact: '社會影響',
            innovation: '創新能力'
          };
          const labelRadius = (maxRadius * 0.7) + 25;
          const labelAngle = trianglePoints[i].angle;
          const labelX = center + labelRadius * Math.cos(labelAngle);
          const labelY = center + labelRadius * Math.sin(labelAngle);

          return (
            <g key={`submetric-${subMetric}`}>
              {/* 頂點圓點 */}
              <circle cx={point.x} cy={point.y} r="3" fill="#3b82f6" />
              {/* 標籤 */}
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-semibold fill-blue-600"
              >
                {subMetricNames[subMetric]}
              </text>
              {/* 分數 */}
              <text
                x={labelX}
                y={labelY + 10}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-blue-500"
              >
                {point.score}
              </text>
            </g>
          );
        })}

        {/* 外圈20個角色圖標 - 移除，因為已經在 Result.tsx 中繪製了 */}
        {/* {archetypePositions.map((pos, i) => { ... })} */}
      </svg>

      {/* 圖例 */}
      <div className="flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-100 border-2 border-red-500 rounded"></div>
          <span>五大元素</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
          <span>三大子維度</span>
        </div>
      </div>
    </div>
  );
}
