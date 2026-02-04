import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { name: '2020', value: 30, spiritual: 20 },
  { name: '2021', value: 45, spiritual: 35 },
  { name: '2022', value: 55, spiritual: 50 },
  { name: '2023', value: 70, spiritual: 65 },
  { name: '2024', value: 85, spiritual: 80 },
  { name: '2025', value: 95, spiritual: 90 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-4 rounded-lg shadow-lg border border-white/50">
        <p className="font-serif font-bold mb-2">{label}</p>
        <p className="text-primary text-sm">
          產業成長: {payload[0].value}%
        </p>
        <p className="text-secondary-foreground text-sm">
          靈性需求: {payload[1].value}%
        </p>
      </div>
    );
  }
  return null;
};

const TrendChart = () => {
  return (
    <div className="w-full h-[400px] glass-card rounded-2xl p-6">
      <div className="mb-6 flex justify-between items-center">
        <h3 className="text-xl font-serif font-semibold">內在探索市場成長趨勢</h3>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            <span className="text-muted-foreground">產業規模</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-secondary"></span>
            <span className="text-muted-foreground">靈性需求</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorSpiritual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#666', fontSize: 12 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#666', fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="hsl(var(--primary))" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorValue)" 
            animationDuration={2000}
          />
          <Area 
            type="monotone" 
            dataKey="spiritual" 
            stroke="hsl(var(--secondary))" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSpiritual)" 
            animationDuration={2000}
            animationBegin={500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
