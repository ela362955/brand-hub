import React from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ShoppingCart, CheckCircle, Star, Sparkles, Check } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';

// Consultation service data - can be edited here
const consultationServices = [
    {
        id: 'consult-fay-soul',
        title: '靈魂定位諮詢',
        subtitle: '找到你的人生航向',
        tags: ['熱門', '1對1'],
        tagColors: ['bg-red-500', 'bg-amber-500'],
        lecturer: '映彤 Daphne',
        lecturerId: 'yingtong',
        duration: '60 分鐘',
        specialty: '靈魂原型解讀、生命藍圖分析',
        price: 3600,
        originalPrice: 4800,
        headerBg: 'from-indigo-600 to-blue-700',
        available: true,
    },
    {
        id: 'consult-weixuan-energy',
        title: '能量場校準',
        subtitle: '調整你的頻率狀態',
        tags: ['線上', '遠距'],
        tagColors: ['bg-emerald-500', 'bg-teal-500'],
        lecturer: '韋暄',
        lecturerId: 'weixuan',
        duration: '45 分鐘',
        specialty: '能量清理、財富能量下載',
        price: 2800,
        originalPrice: 3500,
        headerBg: 'from-emerald-600 to-teal-700',
        available: true,
    },
    {
        id: 'consult-baigao-sound',
        title: '聲音療癒諮詢',
        subtitle: '用頻率調整空間磁場',
        tags: ['課程', '線上'],
        tagColors: ['bg-purple-500', 'bg-violet-500'],
        lecturer: '白高',
        lecturerId: 'baigao',
        duration: '30 分鐘',
        specialty: '432Hz 調頻、環境聲音療癒',
        price: 1800,
        originalPrice: 2400,
        headerBg: 'from-purple-600 to-violet-700',
        available: true,
    },
    {
        id: 'consult-weiyu-focus',
        title: '專注力與行動力指南',
        subtitle: '打破拖延、啟動行動',
        tags: ['實體', '工作坊'],
        tagColors: ['bg-orange-500', 'bg-amber-600'],
        lecturer: '炫聿',
        lecturerId: 'xuanyu',
        duration: '90 分鐘',
        specialty: '目標設定、專注力訓練、命盤分析',
        price: 4200,
        originalPrice: 5500,
        headerBg: 'from-orange-600 to-amber-700',
        available: true,
    },
    {
        id: 'consult-yuzhen-family',
        title: '家庭和諧諮詢',
        subtitle: '化解後顧之憂',
        tags: ['線上', '親子'],
        tagColors: ['bg-pink-500', 'bg-rose-500'],
        lecturer: '語蓁',
        lecturerId: 'yuzhen',
        duration: '60 分鐘',
        specialty: '居家平安、家庭溝通、親子關係',
        price: 2600,
        originalPrice: 3200,
        headerBg: 'from-pink-600 to-rose-700',
        available: true,
    },

];

const ConsultationCard = ({ service, onAddToCart }: { service: typeof consultationServices[0], onAddToCart: (service: any) => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-stone-100 flex flex-col h-full"
        >
            {/* Header */}
            <div className={`bg-gradient-to-r ${service.headerBg} p-6 text-white`}>
                <div className="flex gap-2 mb-3">
                    {service.tags.map((tag, idx) => (
                        <span key={idx} className={`${service.tagColors[idx]} text-white text-xs font-bold px-2 py-1 rounded`}>
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                <p className="text-white/80 text-sm">{service.subtitle}</p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 flex-grow flex flex-col">
                <h4 className="font-bold text-slate-800 text-lg flex-none">{service.title}:{service.subtitle}</h4>

                <div className="space-y-2 text-sm text-slate-600 flex-grow">
                    <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-amber-500" />
                        <span>講師: <strong className="text-slate-800">{service.lecturer}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-500" />
                        <span>時長: {service.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-500" />
                        <span>專長: {service.specialty}</span>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Check className="w-3 h-3 text-green-500" /> 購買後請至會員中心預約時間</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1"><Check className="w-3 h-3 text-green-500" /> 有效期: 購買日起 6 個月內</p>
                    </div>
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-stone-100 mt-auto">
                    {service.price === 0 ? (
                        <div className="text-3xl font-bold text-green-600">免費</div>
                    ) : (
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-900">NT$ {service.price.toLocaleString()}</span>
                            {service.originalPrice > service.price && (
                                <span className="text-sm text-slate-400 line-through">NT$ {service.originalPrice.toLocaleString()}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Add to Cart Button */}
                <Button
                    onClick={() => onAddToCart(service)}
                    className="w-full py-5 text-base rounded-xl transition-all bg-slate-900 hover:bg-amber-600 text-white mt-4"
                >
                    <><ShoppingCart className="w-4 h-4 mr-2" /> {service.price === 0 ? '免費領取' : '加入購物車'}</>
                </Button>
            </div>
        </motion.div>
    );
};

const Consultation = () => {
    const { addToCart } = useCart();

    const handleAddToCart = (service: any) => {
        addToCart({
            id: service.id,
            name: `${service.title} - ${service.lecturer}`,
            price: service.price,
            originalPrice: service.originalPrice,
            description: `${service.duration} | ${service.specialty} | 含: ${service.lecturer} 1對1諮詢`,
            lecturerId: service.lecturerId || 'unknown-lecturer',
            lecturerName: service.lecturer,
            type: 'consultation' // This helps Member Center identify it as a voucher
        });
    };

    return (
        <Layout>
            {/* Hero */}
            <section className="relative py-24 pt-32 overflow-hidden bg-gradient-to-b from-amber-50 to-white">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-bold mb-6 border border-amber-200">
                            <Sparkles className="w-3 h-3 fill-amber-500 text-amber-500" />
                            1-on-1 Consultation
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                            諮詢服務
                        </h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            與靈域共創局的導師們進行一對一深度對話，<br />
                            找到屬於你的<span className="text-amber-700 font-bold">生命導航方向</span>。
                        </p>
                    </motion.div>
                </div>

                {/* Background */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-100/30 rounded-full blur-[100px] -z-10" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-100/40 rounded-full blur-[100px] -z-10" />
            </section>

            {/* Consultation Cards Grid */}
            <section className="py-20 bg-[#FDFBF7]">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {consultationServices.map((service) => (
                            <ConsultationCard key={service.id} service={service} onAddToCart={handleAddToCart} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-slate-900 text-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-serif font-bold mb-4">
                        不確定該選哪個諮詢？
                    </h2>
                    <p className="text-slate-400 mb-6">
                        可以先透過免費的靈魂探索測驗，了解自己的需求再決定。
                    </p>
                    <Button
                        className="px-8 py-6 bg-amber-600 hover:bg-amber-50 text-white rounded-full text-lg"
                        onClick={() => window.open('https://l2-mirror-crown.kit.com/04fce1bc62', '_blank')}
                    >
                        免費靈魂測驗 →
                    </Button>
                </div>
            </section>
        </Layout>
    );
};

export default Consultation;
