import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Check, Sparkles, Gift, Zap, ShoppingCart, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface StackItem {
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
    className?: string;
    productId?: string;
    productDescription?: string;
    onAddToCart?: (product: { id: string; name: string; price: number; originalPrice: number; description: string }) => void;
}

const ValueStack: React.FC<ValueStackProps> = ({
    title,
    items,
    totalValue,
    offerPrice,
    ctaText = "加入購物車",
    className,
    productId,
    productDescription,
    onAddToCart
}) => {
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        if (onAddToCart && productId) {
            onAddToCart({
                id: productId,
                name: title,
                price: offerPrice,
                originalPrice: totalValue,
                description: productDescription || '',
            });
            setAdded(true);
            setTimeout(() => setAdded(false), 2000);
        }
    };

    return (
        <GlassCard className={cn("overflow-hidden border-amber-500/20", className)}>
            <div className="bg-amber-500/5 p-6 border-b border-amber-500/10">
                <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-amber-600 animate-pulse" />
                    <span className="text-xs font-bold text-amber-600 tracking-wider uppercase">High Value Offer</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">{title}</h3>
            </div>

            <div className="p-6 space-y-4">
                {items.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={cn(
                            "flex items-start gap-3 p-3 rounded-lg border",
                            item.type === 'main' ? "bg-white/50 border-amber-500/20 shadow-sm" :
                                item.type === 'bonus' ? "bg-amber-50/30 border-amber-100/50" :
                                    "bg-yellow-50/50 border-yellow-100/50"
                        )}
                    >
                        <div className={cn(
                            "mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs",
                            item.type === 'main' ? "bg-amber-600" :
                                item.type === 'bonus' ? "bg-amber-400" :
                                    "bg-yellow-400"
                        )}>
                            {item.type === 'gift' ? <Gift className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                        </div>
                        <div className="flex-grow">
                            <div className="flex justify-between items-start">
                                <span className={cn("font-bold text-sm text-slate-800", item.type === 'main' ? "text-lg" : "")}>
                                    {item.name}
                                    {item.type === 'bonus' && <span className="ml-2 text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">BONUS</span>}
                                    {item.type === 'gift' && <span className="ml-2 text-xs bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">GIFT</span>}
                                </span>
                                <span className="text-slate-400 line-through text-xs font-mono ml-2">
                                    ${item.value.toLocaleString()}
                                </span>
                            </div>
                            {item.description && (
                                <p className="text-xs text-slate-500 mt-1">{item.description}</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="p-8 bg-gradient-to-b from-white/0 to-amber-500/5 text-center">
                <div className="mb-2 text-slate-400 text-sm font-bold uppercase tracking-widest">Total Value</div>
                <div className="text-3xl font-bold text-slate-300 line-through decoration-red-500/50 decoration-2 mb-4">
                    ${totalValue.toLocaleString()}
                </div>

                <div className="inline-flex flex-col items-center animate-pulse">
                    <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 shadow-lg">
                        SAVE {Math.round((1 - offerPrice / totalValue) * 100)}% TODAY
                    </div>
                    <div className="text-6xl font-serif font-bold text-amber-600 mb-2 drop-shadow-sm">
                        ${offerPrice.toLocaleString()}
                    </div>
                </div>

                <Button
                    onClick={handleAddToCart}
                    disabled={added}
                    className={cn(
                        "w-full h-14 rounded-full text-xl font-bold mt-8 shadow-xl shadow-amber-500/20 hover:scale-105 transition-all text-white",
                        added ? "bg-green-600 hover:bg-green-600" : "bg-slate-900 hover:bg-slate-800"
                    )}
                >
                    {added ? (
                        <><CheckCircle className="w-5 h-5 mr-2" /> 已加入購物車!</>
                    ) : (
                        <><ShoppingCart className="w-5 h-5 mr-2" /> {ctaText}</>
                    )}
                </Button>
                <p className="mt-4 text-xs text-slate-400">
                    點擊加入購物車後，可在導航列查看購物車
                </p>
            </div>
        </GlassCard>
    );
};

export default ValueStack;
