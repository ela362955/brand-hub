import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Users } from 'lucide-react';

const ImmersiveHero = ({ onStartQuiz }: { onStartQuiz: () => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = canvas.width = window.innerWidth;
        let h = canvas.height = window.innerHeight;

        // Resize handler
        const handleResize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        // Ethereal Light Theme logic
        const particles: any[] = [];
        const particleCount = 80; // Slightly less dense for cleaner look

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            color: string;
            alpha: number;

            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.vx = (Math.random() - 0.5) * 0.15; // Slower movement
                this.vy = (Math.random() - 0.5) * 0.15;
                this.size = Math.random() * 4; // Slightly larger, softer
                // Ethereal colors: Soft Gold, Lavender, Rose Quartz
                const colors = ['251, 191, 36', '167, 139, 250', '244, 114, 182'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.alpha = Math.random() * 0.4; // More transparent
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0) this.x = w;
                if (this.x > w) this.x = 0;
                if (this.y < 0) this.y = h;
                if (this.y > h) this.y = 0;
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
                ctx.fill();

                // Soft Glow
                ctx.shadowBlur = 20;
                ctx.shadowColor = `rgba(${this.color}, 0.4)`;
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Animation Loop
        let animationFrameId: number;
        const animate = () => {
            if (!ctx) return;

            // Clear with slight fade for trail - Light background (Warm Cream)
            ctx.fillStyle = 'rgba(255, 253, 245, 0.2)';
            ctx.fillRect(0, 0, w, h);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Connection lines (constellation effect) - Golden/Purple threads
            particles.forEach((a, i) => {
                particles.slice(i + 1).forEach(b => {
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 180) {
                        ctx.beginPath();
                        // Soft purple/gold connections
                        ctx.strokeStyle = `rgba(167, 139, 250, ${0.15 - distance / 1500})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                });
            });

            animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#fffdf5] text-slate-800">
            {/* Dynamic Canvas Background */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0"
            />

            {/* Soft Gradient Overlays for "Heavenly" feel relative to corners */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-purple-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-pink-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    {/* Brand Badge */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="inline-block mb-8"
                    >
                        <div className="px-5 py-2 border border-purple-900/10 rounded-full bg-white/40 backdrop-blur-md text-purple-800 font-mono text-xs tracking-[0.3em] uppercase shadow-sm">
                            Spirit Realm Co-Creation Bureau
                        </div>
                    </motion.div>

                    {/* Main Headline - Elegant Serif */}
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 tracking-tighter leading-tight text-slate-900">
                        靈域<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 animate-pulse-slow">共創局</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed font-light tracking-wide">
                        這不僅是預測，這是一場<span className="text-slate-900 font-medium border-b border-purple-300 pb-1">靈魂的覺醒運動</span>。<br />
                        為您連結全球頂尖導師，在數據與靈性之間，找回生命的絕對主導權。
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <a
                            href="https://l2-mirror-crown.kit.com/04fce1bc62"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 shadow-xl hover:shadow-2xl inline-flex items-center"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                開始免費靈魂屬性測驗 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>

                        <Link href="/lecturers">
                            <button className="px-10 py-5 border border-slate-200 text-slate-700 bg-white/50 rounded-full font-medium hover:bg-white hover:border-purple-200 hover:text-purple-700 transition-all backdrop-blur-sm flex items-center gap-3 group shadow-sm">
                                <Users className="w-5 h-5 text-slate-400 group-hover:text-purple-500 transition-colors" />
                                認識頂尖導師
                            </button>
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
            >
                <span className="text-[10px] uppercase tracking-[0.2em]">Scroll to Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-slate-400 to-transparent" />
            </motion.div>
        </section>
    );
};

export default ImmersiveHero;
