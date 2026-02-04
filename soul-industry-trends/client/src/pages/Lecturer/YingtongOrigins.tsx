import React from 'react';
import YingtongLayout from './YingtongLayout';
import { motion } from 'framer-motion';

const YingtongOrigins = () => {
    return (
        <YingtongLayout>
            <div className="bg-white font-sans text-[#590D22]">
                {/* Hero Section */}
                <section className="bg-[#FEF4EA] py-20 text-center">
                    <div className="container mx-auto px-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            作品起源
                        </motion.h1>
                        <p className="text-xl text-[#590D22]/70 max-w-2xl mx-auto">
                            每一個作品，都是來自宇宙的禮物，承載著特定的頻率與祝福。
                        </p>
                    </div>
                </section>

                {/* 3-Column Stories Grid */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Story 1: Soul Blueprint */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="mb-6 overflow-hidden rounded-2xl shadow-lg">
                                    <img
                                        src="/images/yingtong/origin-1.webp"
                                        alt="Soul Blueprint Origin"
                                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#DD7E7C] transition-colors">靈魂藍圖</h3>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    這一切的開始，源於我對「我是誰」的探問。2019年，當我第一次接觸到靈魂藍圖，那種被深深理解的震撼，讓我決定將這份禮物帶給更多人。
                                </p>
                                <a href="#" className="font-bold border-b-2 border-[#DD7E7C] inline-block pb-1">閱讀更多</a>
                            </motion.div>

                            {/* Story 2: Light Language */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="group"
                            >
                                <div className="mb-6 overflow-hidden rounded-2xl shadow-lg">
                                    <img
                                        src="/images/yingtong/origin-2.webp"
                                        alt="Light Language Origin"
                                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#DD7E7C] transition-colors">大地光語</h3>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    在一次深度的冥想中，我感受到一股來自大地母親的溫柔能量，化作無法言喻的音頻從我口中流淌而出。那就是「大地光語」的誕生。
                                </p>
                                <a href="#" className="font-bold border-b-2 border-[#DD7E7C] inline-block pb-1">閱讀更多</a>
                            </motion.div>

                            {/* Story 3: Cards */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="group"
                            >
                                <div className="mb-6 overflow-hidden rounded-2xl shadow-lg">
                                    <img
                                        src="/images/yingtong/origin-3.webp"
                                        alt="Cards Origin"
                                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#DD7E7C] transition-colors">聆心之聲</h3>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    為了讓孩子也能在愛中成長，我將這份靈性的智慧轉化為充滿童趣的圖畫與故事，希望能成為家庭情感流動的橋樑。
                                </p>
                                <a href="#" className="font-bold border-b-2 border-[#DD7E7C] inline-block pb-1">閱讀更多</a>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Quote Section */}
                <section className="bg-[#590D22] text-white py-24 text-center">
                    <div className="container mx-auto px-4">
                        <p className="text-2xl md:text-4xl font-serif italic mb-8 max-w-4xl mx-auto leading-relaxed">
                            "Creation is not making something out of nothing, it is rediscovering what has always been there."
                        </p>
                        <p className="text-lg opacity-80">— Yingtong</p>
                    </div>
                </section>
            </div>
        </YingtongLayout>
    );
};

export default YingtongOrigins;
