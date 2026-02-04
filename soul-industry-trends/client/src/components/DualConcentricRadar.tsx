import React, { useMemo } from 'react';
import { Element, SubMetric, ROLES, RoleId } from '@/lib/soulData';

interface DualConcentricRadarProps {
  elements1: Record<Element, number>;
  subMetrics1: Record<SubMetric, number>;
  elements2: Record<Element, number>;
  subMetrics2: Record<SubMetric, number>;
  maxScore?: number;
  width?: number;
  height?: number;
}

export function DualConcentricRadar({
  elements1,
  subMetrics1,
  elements2,
  subMetrics2,
  maxScore = 45,
  width = 400,
  height = 400
}: DualConcentricRadarProps) {
  // 元素順序（五邊形頂點）
  const elementOrder: Element[] = ['red_eagle', 'wind_voice', 'mystic_deer', 'star_fox', 'thunder_horn'];

  // 子維度順序（三角形頂點）
  const subMetricOrder: SubMetric[] = ['self_awakening', 'social_impact', 'innovation'];

  // SVG參數
  const svgSize = 600;
  const center = svgSize / 2;
  const maxRadius = 180;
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
      const x = center + (maxRadius * 0.65) * Math.cos(angle);
      const y = center + (maxRadius * 0.65) * Math.sin(angle);
      return { x, y, angle };
    });
  }, []);

  // Helper to calculate points for a dataset
  const getPentagonDataPoints = (elements: Record<Element, number>) => {
    return elementOrder.map((element, i) => {
      const score = elements[element];
      const normalizedScore = Math.min(score / maxScore, 1);
      const radius = normalizedScore * maxRadius;
      const angle = pentagonPoints[i].angle;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y, score, element };
    });
  };

  const getTriangleDataPoints = (subMetrics: Record<SubMetric, number>) => {
    return subMetricOrder.map((subMetric, i) => {
      const score = subMetrics[subMetric];
      const subMetricMaxScore = 45;
      const normalizedScore = Math.min(score / subMetricMaxScore, 1);
      const radius = normalizedScore * (maxRadius * 0.65);
      const angle = trianglePoints[i].angle;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return { x, y, score, subMetric };
    });
  };

  // User 1 Data
  const pentagonData1 = useMemo(() => getPentagonDataPoints(elements1), [elements1]);
  const triangleData1 = useMemo(() => getTriangleDataPoints(subMetrics1), [subMetrics1]);

  // User 2 Data
  const pentagonData2 = useMemo(() => getPentagonDataPoints(elements2), [elements2]);
  const triangleData2 = useMemo(() => getTriangleDataPoints(subMetrics2), [subMetrics2]);

  // Path Generators
  const getPath = (points: { x: number, y: number }[]) => {
    if (points.length === 0) return '';
    return `M ${points.map(p => `${p.x},${p.y}`).join(' ')} Z`;
  };

  // Grid Lines
  const gridLines = useMemo(() => {
    const lines = [];
    for (let layer = 1; layer <= gridLayers; layer++) {
      const layerRadius = (layer / gridLayers) * maxRadius;
      const points = elementOrder.map((_, i) => {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const x = center + layerRadius * Math.cos(angle);
        const y = center + layerRadius * Math.sin(angle);
        return `${x},${y}`;
      });
      lines.push({ path: `M ${points.join(' ')} Z`, key: `grid-${layer}` });
    }
    elementOrder.forEach((_, i) => {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const x2 = center + maxRadius * Math.cos(angle);
      const y2 = center + maxRadius * Math.sin(angle);
      lines.push({ path: `M ${center},${center} L ${x2},${y2}`, key: `radial-${i}` });
    });
    return lines;
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className="bg-transparent"
      >
        {/* Grid */}
        <g stroke="#e2e8f0" strokeWidth="1" fill="none">
          {gridLines.map(line => <path key={line.key} d={line.path} />)}
        </g>

        {/* User 1 Layers (Blue) */}
        <path d={getPath(pentagonData1)} fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="3" />
        <path d={getPath(triangleData1)} fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* User 2 Layers (Purple) */}
        <path d={getPath(pentagonData2)} fill="rgba(147, 51, 234, 0.2)" stroke="#9333ea" strokeWidth="3" />
        <path d={getPath(triangleData2)} fill="none" stroke="#9333ea" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* Labels */}
        {pentagonPoints.map((p, i) => {
          const elementNames: Record<Element, string> = {
            red_eagle: '赤鷹', wind_voice: '風語', mystic_deer: '玄鹿', thunder_horn: '雷角', star_fox: '星狐'
          };
          const labelRadius = maxRadius + 35;
          const lx = center + labelRadius * Math.cos(p.angle);
          const ly = center + labelRadius * Math.sin(p.angle);
          return (
            <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="text-[28px] font-black fill-slate-400">
              {elementNames[elementOrder[i]]}
            </text>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/30"></div>
          <span className="text-[11px] font-bold text-slate-500">你</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded-full shadow-lg shadow-purple-500/30"></div>
          <span className="text-[11px] font-bold text-slate-500">對方</span>
        </div>
      </div>
    </div>
  );
}
