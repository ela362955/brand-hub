import React from 'react';
import { useRoute } from 'wouter';
import { Link } from 'wouter';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { useOrders } from '@/contexts/OrderContext';
import { CheckCircle, Package, ArrowRight, Download, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderSuccess = () => {
    const [match, params] = useRoute('/order-success/:id');
    const { getOrderById } = useOrders();

    const order = params?.id ? getOrderById(params.id) : undefined;
    const hasQuiz = order?.items.some(item => item.id === 'soul-report-basic' || item.name.includes('多維度測驗'));

    if (!order) {
        return (
            <Layout>
                <div className="min-h-screen bg-[#fffdf5] pt-32 pb-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">找不到訂單</h1>
                        <p className="text-slate-500 mb-8">此訂單可能已過期或不存在。</p>
                        <Link href="/dashboard">
                            <Button className="bg-slate-900 hover:bg-amber-600 text-white">
                                返回會員中心
                            </Button>
                        </Link>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="min-h-screen bg-[#fffdf5] pt-28 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto">

                        {/* Success Header */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="text-center mb-12"
                        >
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </div>
                            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                                付款成功！
                            </h1>
                            <p className="text-slate-500">
                                感謝您的購買，您的訂單已建立完成。
                            </p>
                        </motion.div>

                        {/* Order Info Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white rounded-2xl p-8 border border-stone-100 shadow-lg mb-8"
                        >
                            <div className="flex justify-between items-start mb-6 pb-6 border-b border-stone-100">
                                <div>
                                    <p className="text-sm text-slate-400 mb-1">訂單編號</p>
                                    <p className="text-lg font-mono font-bold text-slate-900">{order.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-400 mb-1">訂單狀態</p>
                                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                                        已付款
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
                                <Calendar className="w-4 h-4" />
                                <span>訂購時間：{new Date(order.createdAt).toLocaleString('zh-TW')}</span>
                            </div>

                            {/* Order Items */}
                            <div className="space-y-4 mb-6">
                                <h3 className="font-bold text-slate-800">購買項目</h3>
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-4 bg-stone-50 rounded-xl">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                                                <Package className="w-6 h-6 text-amber-600" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{item.name}</p>
                                                {item.description && (
                                                    <p className="text-xs text-slate-500">{item.description}</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-slate-900">NT$ {item.price.toLocaleString()}</p>
                                            <p className="text-xs text-slate-400">x {item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Total */}
                            <div className="flex justify-between items-center pt-6 border-t border-stone-100">
                                <span className="text-lg font-bold text-slate-800">總計</span>
                                <span className="text-2xl font-bold text-amber-600">NT$ {order.totalPrice.toLocaleString()}</span>
                            </div>
                        </motion.div>

                        {/* What's Next */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="bg-amber-50 rounded-2xl p-8 border border-amber-100 mb-8"
                        >
                            <h3 className="font-bold text-amber-900 mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                接下來會發生什麼？
                            </h3>
                            <ul className="space-y-3 text-amber-800">
                                <li className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                                    <span>您的課程/諮詢券已自動發放到會員中心的「我的訂單」。</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                                    <span>如需預約諮詢時間，請前往會員中心查看預約說明。</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                                    <span>課程內容可在「我的課程」中觀看（如有）。</span>
                                </li>
                            </ul>
                        </motion.div>

                        {/* Special Action for Quiz */}
                        {hasQuiz && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="bg-gradient-to-r from-amber-600 to-yellow-600 rounded-2xl p-8 mb-8 text-center text-white shadow-lg relative overflow-hidden"
                            >
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-serif font-bold mb-2">準備好探索靈魂了嗎？</h3>
                                    <p className="mb-6 opacity-90">您的靈魂多維度報告已準備就緒，現在就可以開始測驗。</p>
                                    <Link href="/quiz-start">
                                        <Button className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-6 text-lg rounded-xl shadow-md w-full sm:w-auto font-bold">
                                            立即開始測驗 <ArrowRight className="w-5 h-5 ml-2" />
                                        </Button>
                                    </Link>
                                </div>
                                {/* Background decorative circles */}
                                <div className="absolute top-[-50%] left-[-10%] w-60 h-60 bg-white/10 rounded-full blur-3xl" />
                                <div className="absolute bottom-[-50%] right-[-10%] w-60 h-60 bg-white/10 rounded-full blur-3xl" />
                            </motion.div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/dashboard">
                                <Button className="bg-slate-900 hover:bg-amber-600 text-white px-8 py-6 text-lg rounded-xl w-full sm:w-auto">
                                    前往會員中心 <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/products">
                                <Button variant="outline" className="border-slate-200 text-slate-700 px-8 py-6 text-lg rounded-xl w-full sm:w-auto">
                                    繼續購物
                                </Button>
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default OrderSuccess;
