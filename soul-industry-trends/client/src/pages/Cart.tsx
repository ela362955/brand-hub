import React from 'react';
import { useLocation } from 'wouter';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useOrders } from '@/contexts/OrderContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog";

const Cart = () => {
    const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
    const { createOrder } = useOrders();
    const [, setLocation] = useLocation();

    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCheckout = () => {
        setIsCheckoutModalOpen(true);
    };

    const processPayment = () => {
        setIsProcessing(true);
        // Simulate payment gateway delay
        setTimeout(() => {
            const orderItems = items.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                description: item.description,
                lecturerId: item.lecturerId,
                lecturerName: item.lecturerName,
                type: item.type,
            }));
            const order = createOrder(orderItems, totalPrice);

            clearCart();
            setIsProcessing(false);
            setIsCheckoutModalOpen(false);
            setLocation(`/order-success/${order.id}`);
        }, 2000);
    };

    if (items.length === 0) {
        return (
            <Layout>
                <div className="min-h-screen bg-[#fffdf5] pt-32 pb-20">
                    <div className="container mx-auto px-4 text-center">
                        <div className="max-w-md mx-auto">
                            <ShoppingBag className="w-24 h-24 text-stone-200 mx-auto mb-8" />
                            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">
                                購物車是空的
                            </h1>
                            <p className="text-slate-500 mb-8">
                                您還沒有加入任何商品到購物車。
                            </p>
                            <Link href="/products">
                                <Button className="bg-slate-900 hover:bg-amber-600 text-white px-8 py-6 text-lg rounded-xl">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    探索商品服務
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="min-h-screen bg-[#fffdf5] pt-28 pb-20">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">購物車</h1>
                    <p className="text-slate-500 mb-10">共 {items.length} 項商品</p>

                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-6">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm flex gap-6 items-start"
                                >
                                    {/* Product Icon/Image Placeholder */}
                                    <div className="w-20 h-20 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                                        <ShoppingBag className="w-8 h-8 text-amber-500" />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-800 text-lg mb-1">{item.name}</h3>
                                        {item.description && (
                                            <p className="text-sm text-slate-500 mb-3">{item.description}</p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200 transition-colors"
                                                >
                                                    <Minus className="w-4 h-4 text-stone-600" />
                                                </button>
                                                <span className="w-8 text-center font-bold text-slate-800">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200 transition-colors"
                                                >
                                                    <Plus className="w-4 h-4 text-stone-600" />
                                                </button>
                                            </div>
                                            {/* Price */}
                                            <div className="text-right">
                                                <div className="font-bold text-slate-900 text-lg">
                                                    NT$ {(item.price * item.quantity).toLocaleString()}
                                                </div>
                                                {item.quantity > 1 && (
                                                    <div className="text-xs text-slate-400">
                                                        NT$ {item.price.toLocaleString()} / 件
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-stone-400 hover:text-red-500 transition-colors p-2"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}

                            {/* Clear Cart */}
                            <button
                                onClick={clearCart}
                                className="text-sm text-stone-400 hover:text-red-500 transition-colors flex items-center gap-1"
                            >
                                <Trash2 className="w-4 h-4" />
                                清空購物車
                            </button>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-3xl p-8 border border-amber-100 shadow-xl sticky top-32">
                                <h3 className="font-serif font-bold text-slate-900 text-lg mb-6 pb-6 border-b border-slate-100">
                                    訂單摘要
                                </h3>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-500">
                                        <span>小計 ({items.reduce((sum, i) => sum + i.quantity, 0)} 件)</span>
                                        <span>NT$ {totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-500">
                                        <span>折扣</span>
                                        <span>- NT$ 0</span>
                                    </div>
                                </div>

                                <div className="flex justify-between text-xl font-bold text-slate-900 pt-6 border-t border-slate-100 mb-8">
                                    <span>總計</span>
                                    <span>NT$ {totalPrice.toLocaleString()}</span>
                                </div>

                                <Button
                                    onClick={handleCheckout}
                                    className="w-full py-6 text-lg bg-slate-900 hover:bg-amber-600 text-white rounded-xl shadow-lg transition-all"
                                >
                                    前往付款 <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>

                                <div className="mt-6 text-center">
                                    <Link href="/products">
                                        <a className="text-sm text-amber-600 hover:text-amber-700">
                                            繼續購物 →
                                        </a>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mock Payment Dialog */}
            <Dialog open={isCheckoutModalOpen} onOpenChange={setIsCheckoutModalOpen}>
                <DialogContent className="sm:max-w-[450px] bg-white rounded-3xl border-none shadow-2xl p-8">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-2">
                            <CreditCard className="w-6 h-6 text-amber-500" />
                            確認付款
                        </DialogTitle>
                        <DialogDescription className="text-slate-500 pt-2">
                            請確認訂單金額並選擇付款方式。
                        </DialogDescription>
                    </DialogHeader>

                    <div className="py-6 space-y-6">
                        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                            <div className="text-xs text-amber-600 font-bold uppercase tracking-wider mb-1">應付總額</div>
                            <div className="text-3xl font-bold text-slate-900">NT$ {totalPrice.toLocaleString()}</div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 border-2 border-slate-900 rounded-2xl flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                                        <CreditCard className="w-5 h-5 text-slate-600" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-bold text-slate-800">信用卡 / 簽帳卡</div>
                                        <div className="text-xs text-slate-400">VISA, Mastercard, JCB</div>
                                    </div>
                                </div>
                                <div className="w-5 h-5 rounded-full border-4 border-slate-900 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-slate-900"></div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-slate-400 justify-center">
                                <ShieldCheck className="w-3 h-3" />
                                您的交易受靈域加密技術保護
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="flex-col gap-3">
                        <Button
                            onClick={processPayment}
                            disabled={isProcessing}
                            className={`w-full py-6 text-lg rounded-xl shadow-lg transition-all ${isProcessing ? 'bg-slate-400' : 'bg-slate-900 hover:bg-amber-600 text-white'}`}
                        >
                            {isProcessing ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    處理中...
                                </div>
                            ) : (
                                `確認付款 NT$ ${totalPrice.toLocaleString()}`
                            )}
                        </Button>
                        <Button
                            variant="ghost"
                            disabled={isProcessing}
                            onClick={() => setIsCheckoutModalOpen(false)}
                            className="text-slate-400 hover:text-slate-600"
                        >
                            取消並返回
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Layout>
    );
};

export default Cart;
