import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Calendar } from 'lucide-react';
import { RevenueStats } from '@/lib/lecturerData';
import { cn } from '@/lib/utils'; // Assuming this exists or simple helper

interface RevenueChartProps {
    stats: RevenueStats;
}

const RevenueChart: React.FC<RevenueChartProps> = ({ stats }) => {
    // Mock monthly data generation (since we only have total/monthly scalar values in mock)
    // We'll generate a 6-month trend relative to the monthlyEarnings
    const months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
    const dataPoints = months.map((month, i) => {
        // Random variance between 0.8 and 1.2 of avg monthly
        const variance = 0.8 + Math.random() * 0.4;
        // Trend upward
        const trend = 1 + (i * 0.1);
        return {
            month,
            value: Math.floor(stats.monthlyEarnings * variance * trend * 0.6) // Scale down a bit so Feb is peak matching current
        };
    });
    // Ensure Feb matches or is close to current monthly
    dataPoints[5].value = stats.monthlyEarnings;

    const maxValue = Math.max(...dataPoints.map(d => d.value));

    return (
        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-xl shadow-amber-50">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h3 className="text-stone-500 font-bold text-xs tracking-widest uppercase mb-1">Total Revenue</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-serif font-bold text-slate-800">
                            $ {stats.totalEarnings.toLocaleString()}
                        </span>
                        <span className="text-green-500 text-xs font-bold flex items-center bg-green-50 px-2 py-0.5 rounded-full">
                            <TrendingUp className="w-3 h-3 mr-1" /> +12%
                        </span>
                    </div>
                </div>
                <div className="text-right">
                    <h3 className="text-stone-500 font-bold text-xs tracking-widest uppercase mb-1">This Month</h3>
                    <div className="text-xl font-serif font-bold text-amber-600">
                        $ {stats.monthlyEarnings.toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Chart Area */}
            <div className="h-[200px] flex items-end justify-between gap-4">
                {dataPoints.map((point, index) => {
                    const heightPercent = (point.value / maxValue) * 100;
                    return (
                        <div key={point.month} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                            <div className="relative w-full flex items-end justify-center h-full">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${heightPercent}%` }}
                                    transition={{ duration: 1, delay: index * 0.1, type: "spring" }}
                                    className={cn(
                                        "w-full max-w-[40px] rounded-t-lg opacity-80 group-hover:opacity-100 transition-opacity min-h-[4px]",
                                        index === 5 ? "bg-gradient-to-t from-amber-500 to-amber-300" : "bg-slate-200 group-hover:bg-amber-200"
                                    )}
                                >
                                    {/* Tooltip on hover */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                                        $ {point.value.toLocaleString()}
                                    </div>
                                </motion.div>
                            </div>
                            <span className={cn(
                                "text-xs font-bold",
                                index === 5 ? "text-amber-600" : "text-stone-400"
                            )}>
                                {point.month}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 pt-6 border-t border-dashed border-stone-200 flex justify-between items-center text-sm text-stone-500">
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Last payout: {stats.lastPayoutDate}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>Pending: </span>
                    <span className="font-bold text-slate-700">$ {stats.pendingPayout.toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
};

export default RevenueChart;
