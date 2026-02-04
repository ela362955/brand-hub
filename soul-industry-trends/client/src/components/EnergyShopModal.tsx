import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ShoppingCart, Check, MapPin, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface EnergyShopModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultRoseGoldNumber: number;
    defaultSilverNumber: number;
}

const ENERGY_TITLES: Record<string, string> = {
    '1': '自信與開創',
    '2': '協調與連結',
    '3': '創意與表達',
    '4': '穩定與秩序',
    '5': '自由與冒險',
    '6': '愛與責任',
    '7': '智慧與真理',
    '8': '豐盛與權力',
    '9': '慈悲與圓滿',
};

const COIN_PRICE = 1680;

const EnergyShopModal: React.FC<EnergyShopModalProps> = ({
    isOpen,
    onClose,
    defaultRoseGoldNumber,
    defaultSilverNumber
}) => {
    const [step, setStep] = useState<'select' | 'checkout'>('select');
    const [selectedColor, setSelectedColor] = useState<'rose' | 'silver'>('silver');
    const [selectedNumber, setSelectedNumber] = useState(defaultSilverNumber);
    const [quantity, setQuantity] = useState(1);

    // Checkout form
    const [recipientName, setRecipientName] = useState('');
    const [recipientPhone, setRecipientPhone] = useState('');
    const [recipientAddress, setRecipientAddress] = useState('');

    const handleColorChange = (color: 'rose' | 'silver') => {
        setSelectedColor(color);
        setSelectedNumber(color === 'rose' ? defaultRoseGoldNumber : defaultSilverNumber);
    };

    const handleAddToCart = () => {
        setStep('checkout');
    };

    const handleCheckout = () => {
        // Mock checkout - would integrate with payment system
        alert(`訂單已送出！\n商品：${selectedColor === 'rose' ? '玫瑰金' : '銀色'} ${selectedNumber}號 能量幣 x${quantity}\n收件人：${recipientName}\n電話：${recipientPhone}\n地址：${recipientAddress}`);
        onClose();
    };

    const totalPrice = COIN_PRICE * quantity;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-white/90 backdrop-blur p-5 border-b flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <ShoppingCart className="w-5 h-5 text-amber-600" />
                                <h2 className="text-lg font-bold text-slate-800">
                                    {step === 'select' ? '選擇您的能量幣' : '結帳資訊'}
                                </h2>
                            </div>
                            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6">
                            {step === 'select' ? (
                                <div className="space-y-6">
                                    {/* Color Selection */}
                                    <div>
                                        <Label className="text-sm font-bold text-slate-700 mb-3 block">選擇顏色</Label>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => handleColorChange('rose')}
                                                className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${selectedColor === 'rose'
                                                        ? 'border-amber-400 bg-amber-50'
                                                        : 'border-slate-200 hover:border-amber-200'
                                                    }`}
                                            >
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F4C430] to-[#B8860B] border-2 border-[#FFD700] shadow" />
                                                <div className="text-left">
                                                    <p className="font-bold text-slate-800">玫瑰金</p>
                                                    <p className="text-xs text-slate-500">主能量</p>
                                                </div>
                                                {selectedColor === 'rose' && <Check className="w-5 h-5 text-amber-600 ml-auto" />}
                                            </button>
                                            <button
                                                onClick={() => handleColorChange('silver')}
                                                className={`p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${selectedColor === 'silver'
                                                        ? 'border-slate-400 bg-slate-50'
                                                        : 'border-slate-200 hover:border-slate-300'
                                                    }`}
                                            >
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 border-2 border-slate-200 shadow" />
                                                <div className="text-left">
                                                    <p className="font-bold text-slate-800">銀色</p>
                                                    <p className="text-xs text-slate-500">補足能量</p>
                                                </div>
                                                {selectedColor === 'silver' && <Check className="w-5 h-5 text-slate-600 ml-auto" />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Number Selection */}
                                    <div>
                                        <Label className="text-sm font-bold text-slate-700 mb-3 block">選擇號碼</Label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                                <button
                                                    key={num}
                                                    onClick={() => setSelectedNumber(num)}
                                                    className={`p-3 rounded-xl border-2 transition-all ${selectedNumber === num
                                                            ? selectedColor === 'rose'
                                                                ? 'border-amber-400 bg-amber-50'
                                                                : 'border-slate-400 bg-slate-50'
                                                            : 'border-slate-200 hover:border-slate-300'
                                                        }`}
                                                >
                                                    <div className="text-2xl font-serif font-bold text-slate-800">{num}</div>
                                                    <div className="text-[10px] text-slate-500 mt-1">{ENERGY_TITLES[num.toString()]}</div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Selected Summary */}
                                    <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-serif font-bold text-white shadow ${selectedColor === 'rose'
                                                ? 'bg-gradient-to-br from-[#F4C430] to-[#B8860B]'
                                                : 'bg-gradient-to-br from-slate-300 to-slate-500'
                                            }`}>
                                            {selectedNumber}
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-bold text-slate-800">
                                                {selectedColor === 'rose' ? '玫瑰金' : '銀色'} {selectedNumber}號
                                            </p>
                                            <p className="text-sm text-slate-500">{ENERGY_TITLES[selectedNumber.toString()]}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-lg text-amber-600">NT$ {COIN_PRICE.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    {/* Quantity */}
                                    <div className="flex items-center gap-4">
                                        <Label className="text-sm font-bold text-slate-700">數量</Label>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-bold">{quantity}</span>
                                            <button
                                                onClick={() => setQuantity(quantity + 1)}
                                                className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-50"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <Button
                                        onClick={handleAddToCart}
                                        className="w-full bg-amber-500 hover:bg-amber-600 text-white py-6 rounded-xl text-lg"
                                    >
                                        <ShoppingCart className="w-5 h-5 mr-2" />
                                        前往結帳 - NT$ {totalPrice.toLocaleString()}
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {/* Order Summary */}
                                    <div className="bg-slate-50 rounded-xl p-4">
                                        <p className="text-sm font-bold text-slate-700 mb-3">訂單摘要</p>
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-serif font-bold text-white shadow ${selectedColor === 'rose'
                                                    ? 'bg-gradient-to-br from-[#F4C430] to-[#B8860B]'
                                                    : 'bg-gradient-to-br from-slate-300 to-slate-500'
                                                }`}>
                                                {selectedNumber}
                                            </div>
                                            <div className="flex-grow">
                                                <p className="font-bold text-slate-800">
                                                    {selectedColor === 'rose' ? '玫瑰金' : '銀色'} {selectedNumber}號 x{quantity}
                                                </p>
                                                <p className="text-xs text-slate-500">{ENERGY_TITLES[selectedNumber.toString()]}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-amber-600">NT$ {totalPrice.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Shipping Info */}
                                    <div className="space-y-4">
                                        <p className="text-sm font-bold text-slate-700">收件人資訊</p>
                                        <div className="space-y-3">
                                            <div className="relative">
                                                <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                                <Input
                                                    placeholder="收件人姓名"
                                                    value={recipientName}
                                                    onChange={(e) => setRecipientName(e.target.value)}
                                                    className="pl-10"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                                <Input
                                                    placeholder="聯絡電話"
                                                    value={recipientPhone}
                                                    onChange={(e) => setRecipientPhone(e.target.value)}
                                                    className="pl-10"
                                                />
                                            </div>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                                <Input
                                                    placeholder="收件地址"
                                                    value={recipientAddress}
                                                    onChange={(e) => setRecipientAddress(e.target.value)}
                                                    className="pl-10"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Notice */}
                                    <div className="bg-amber-50 rounded-lg p-3 text-xs text-amber-800">
                                        <p className="font-bold mb-1">購買須知</p>
                                        <ul className="space-y-1 text-amber-700">
                                            <li>• 孠杺豫為能量輔助工具，需搭配個人行動與選擇。</li>
                                            <li>• 能量感受因人而異，請以長期觀察為主。</li>
                                        </ul>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-3">
                                        <Button
                                            variant="outline"
                                            onClick={() => setStep('select')}
                                            className="flex-1"
                                        >
                                            返回修改
                                        </Button>
                                        <Button
                                            onClick={handleCheckout}
                                            disabled={!recipientName || !recipientPhone || !recipientAddress}
                                            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white"
                                        >
                                            <Sparkles className="w-4 h-4 mr-2" />
                                            確認送出
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default EnergyShopModal;
