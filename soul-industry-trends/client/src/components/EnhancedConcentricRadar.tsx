import { useEffect, useRef } from 'react';
import { ELEMENT_NAMES, SUBDIMENSION_NAMES } from '@/lib/soulData';

interface EnhancedConcentricRadarProps {
  elements: Record<string, number>;
  subMetrics: Record<string, number>;
  dominantElement: string;
  roleId: string;
}

/**
 * 增強型同心圓多層次雷達圖
 * 結合視覺美感與完整的數據功能性
 */
export function EnhancedConcentricRadar({
  elements,
  subMetrics,
  dominantElement,
  roleId
}: EnhancedConcentricRadarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 五大元素雷達圖數據 - 使用新的元素名稱
  const elementRadarData = [
    { name: '赤鷹', value: elements.red_eagle || 0, fullMark: 45, angle: 90 },
    { name: '風語', value: elements.wind_voice || 0, fullMark: 45, angle: 162 },
    { name: '玄鹿', value: elements.mystic_deer || 0, fullMark: 45, angle: 234 },
    { name: '雷角', value: elements.thunder_horn || 0, fullMark: 45, angle: 306 },
    { name: '星狐', value: elements.star_fox || 0, fullMark: 45, angle: 18 },
  ];

  // 三大子維度雷達圖數據 - 使用新的子維度名稱
  const subMetricRadarData = [
    { name: '自我覺醒', value: subMetrics.self_awakening || 0, fullMark: 45, angle: 90 },
    { name: '社會影響', value: subMetrics.social_impact || 0, fullMark: 45, angle: 210 },
    { name: '創新能力', value: subMetrics.innovation || 0, fullMark: 45, angle: 330 },
  ];

  // 計算極坐標位置
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: centerX + radius * Math.cos(rad),
      y: centerY + radius * Math.sin(rad)
    };
  };

  // 繪製五邊形
  const drawPolygon = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, sides: number, color: string, lineWidth: number = 2) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    
    for (let i = 0; i < sides; i++) {
      const angle = (i * 360 / sides) - 90;
      const point = polarToCartesian(centerX, centerY, radius, angle);
      if (i === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    }
    
    ctx.closePath();
    ctx.stroke();
  };

  // 繪製填充多邊形（用於用戶數據）
  const drawFilledPolygon = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, data: any[], maxRadius: number, color: string, fillOpacity: number = 0.3) => {
    const rgbColor = color.match(/\d+/g);
    if (!rgbColor || rgbColor.length < 3) return;
    
    ctx.fillStyle = `rgba(${rgbColor[0]}, ${rgbColor[1]}, ${rgbColor[2]}, ${fillOpacity})`;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((point, i) => {
      const angle = (i * 360 / data.length) - 90;
      const radius = (point.value / point.fullMark) * maxRadius;
      const coord = polarToCartesian(centerX, centerY, radius, angle);
      if (i === 0) ctx.moveTo(coord.x, coord.y);
      else ctx.lineTo(coord.x, coord.y);
    });
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = 200;

    // 清空畫布
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 繪製背景同心圓
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const radius = (i / 5) * maxRadius;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // 繪製五邊形網格（五大元素）
    for (let i = 1; i <= 5; i++) {
      const radius = (i / 5) * maxRadius;
      drawPolygon(ctx, centerX, centerY, radius, 5, '#d0d0d0', 1);
    }

    // 繪製三角形網格（三大子維度）
    for (let i = 1; i <= 5; i++) {
      const radius = (i / 5) * maxRadius;
      drawPolygon(ctx, centerX, centerY, radius, 3, '#e8e8e8', 0.5);
    }

    // 繪製五邊形軸線
    for (let i = 0; i < 5; i++) {
      const angle = (i * 360 / 5) - 90;
      const point = polarToCartesian(centerX, centerY, maxRadius, angle);
      ctx.strokeStyle = '#c0c0c0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    }

    // 繪製用戶的五大元素數據（紅色）
    drawFilledPolygon(ctx, centerX, centerY, elementRadarData, maxRadius, 'rgb(239, 68, 68)', 0.2);

    // 繪製用戶的三大子維度數據（藍色）
    drawFilledPolygon(ctx, centerX, centerY, subMetricRadarData, maxRadius, 'rgb(59, 130, 246)', 0.15);

    // 繪製五大元素標籤
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    elementRadarData.forEach((data, i) => {
      const angle = (i * 360 / 5) - 90;
      const labelRadius = maxRadius + 40;
      const point = polarToCartesian(centerX, centerY, labelRadius, angle);
      ctx.fillText(data.name, point.x, point.y);
      
      // 繪製分數
      const scoreRadius = maxRadius + 20;
      const scorePoint = polarToCartesian(centerX, centerY, scoreRadius, angle);
      ctx.font = '12px Arial';
      ctx.fillStyle = '#666';
      ctx.fillText(`${data.value}`, scorePoint.x, scorePoint.y);
      ctx.font = 'bold 14px Arial';
      ctx.fillStyle = '#333';
    });

    // 繪製三大子維度標籤
    ctx.fillStyle = '#1e40af';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    subMetricRadarData.forEach((data, i) => {
      const angle = (i * 360 / 3) - 90;
      const labelRadius = maxRadius * 0.6;
      const point = polarToCartesian(centerX, centerY, labelRadius, angle);
      ctx.fillText(data.name, point.x, point.y - 8);
      ctx.fillText(`${data.value}`, point.x, point.y + 8);
    });

    // 繪製中心靈魂符號
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨', centerX, centerY);

    // 繪製圖例
    const legendX = 20;
    const legendY = 20;
    ctx.font = '12px Arial';
    
    // 五大元素圖例
    ctx.fillStyle = 'rgba(239, 68, 68, 0.5)';
    ctx.fillRect(legendX, legendY, 12, 12);
    ctx.strokeStyle = 'rgb(239, 68, 68)';
    ctx.lineWidth = 2;
    ctx.strokeRect(legendX, legendY, 12, 12);
    ctx.fillStyle = '#333';
    ctx.textAlign = 'left';
    ctx.fillText('五大元素', legendX + 18, legendY + 10);
    
    // 三大子維度圖例
    ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.fillRect(legendX, legendY + 20, 12, 12);
    ctx.strokeStyle = 'rgb(59, 130, 246)';
    ctx.lineWidth = 2;
    ctx.strokeRect(legendX, legendY + 20, 12, 12);
    ctx.fillStyle = '#333';
    ctx.fillText('三大子維度', legendX + 18, legendY + 30);

  }, [elements, subMetrics, dominantElement]);

  return (
    <div className="flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="border border-secondary rounded-lg shadow-lg"
      />
      <div className="mt-6 text-center text-sm text-muted-foreground">
        <p>紅色區域：五大元素能量分布</p>
        <p>藍色區域：三大子維度分布</p>
      </div>
    </div>
  );
}
