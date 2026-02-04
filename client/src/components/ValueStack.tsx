import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import GlassCard from '@/components/ui/GlassCard';

interface StackItem {
    name: string;
    value: number;
    type: 'main' | 'bonus' | 'gift';
    description?: string;
}

interface ValueStackProps {
    title: string;
    items: StackItem[];
    totalValue: number;
    offerPrice: number;
    ctaText?: string;
    onCtaClick?: () => void;
    className?: string;
}

const ValueStack: React.FC<ValueStackProps> = ({
    title,
    items,
    totalValue,
    offerPrice,
    ctaText = "立即領取優惠",
    onCtaClick,
    className = ""
}) => {
    return (
        <GlassCard className={`p-0 overflow-hidden ${className}`}>
            {/* Header */}
            <div className="bg-primary/5 p-6 border-b border-primary/10 text-center">
                <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground">
                    {title}
                </h3>
            </div>

            {/* Stack List */}
            <div className="p-6 md:p-8 space-y-4">
                {items.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start justify-between gap-4 border-b border-dashed border-gray-200 pb-4 last:border-0 last:pb-0"
                    >
                        <div className="flex gap-3">
                            <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${item.type === 'main' ? 'bg-primary text-white' : 'bg-secondary/20 text-secondary-foreground'
                                }`}>
                                {item.type === 'main' ? <Star className="w-3 h-3" /> : <Gift className="w-3 h-3" />}
                            </div>
                            <div>
                                <div className="font-bold text-foreground">
                                    {item.type !== 'main' && <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full mr-2">贈品</span>}
                                    {item.name}
                                </div>
                                {item.description && (
                                    <div className="text-sm text-muted-foreground mt-1">
                                        {item.description}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="text-right font-medium text-muted-foreground whitespace-nowrap">
                            價值 ${item.value.toLocaleString()}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Pricing Footer */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/10 p-8 text-center border-t border-primary/10">
                <div className="space-y-2 mb-6">
                    <div className="flex justify-center items-center gap-2 text-muted-foreground">
                        <span className="text-lg">總價值</span>
                        <span className="text-2xl font-bold decoration-2 line-through decoration-red-400">
                            ${totalValue.toLocaleString()}
                        </span>
                    </div>
                    <div className="flex justify-center items-baseline gap-2">
                        <span className="text-xl font-bold text-primary">限時優惠價</span>
                        <span className="text-5xl font-serif font-bold text-foreground">
                            ${offerPrice.toLocaleString()}
                        </span>
                    </div>
                </div>

                <Button
                    onClick={onCtaClick}
                    className="w-full md:w-auto h-14 px-12 text-xl rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 animate-pulse"
                >
                    {ctaText}
                </Button>
            </div>
        </GlassCard>
    );
};

export default ValueStack;
