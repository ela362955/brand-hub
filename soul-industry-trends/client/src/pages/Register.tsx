import React, { useState } from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocation, Link } from 'wouter';
import { motion } from 'framer-motion';
import { User, ArrowRight, Lock, Mail, Sparkles } from 'lucide-react';

const Register = () => {
    const [, setLocation] = useLocation();
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Mock register delay
        setTimeout(() => {
            setIsLoading(false);
            // Simulate successful registration
            alert('註冊成功！歡迎加入靈域共創局。請登入。');
            setLocation('/login');
        }, 1500);
    };

    return (
        <Layout>
            <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gradient-to-br from-amber-50/50 via-warm-white to-orange-50/30">
                {/* Background blobs */}
                <div className="absolute top-20 right-10 w-64 h-64 bg-amber-400/20 rounded-full blur-[80px]" />
                <div className="absolute bottom-20 left-10 w-80 h-80 bg-yellow-500/10 rounded-full blur-[80px]" />

                <div className="w-full max-w-md relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-600 mb-4">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <h1 className="text-3xl font-serif font-bold mb-2 text-slate-800">加入靈域共創局</h1>
                            <p className="text-slate-500">開啟您的靈性落地之旅</p>
                        </div>

                        <GlassCard className="p-8 border-amber-200/30 shadow-2xl shadow-amber-900/5">
                            <form onSubmit={handleRegister} className="space-y-5">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-slate-700">您的稱呼</Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                        <Input
                                            id="name"
                                            type="text"
                                            className="pl-9 bg-white/50 border-amber-200/50 focus:border-amber-400 focus:ring-amber-400/20"
                                            placeholder="請輸入您的名稱"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-slate-700">電子信箱</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                        <Input
                                            id="email"
                                            type="email"
                                            className="pl-9 bg-white/50 border-amber-200/50 focus:border-amber-400 focus:ring-amber-400/20"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="text-slate-700">設定密碼</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                        <Input
                                            id="password"
                                            type="password"
                                            className="pl-9 bg-white/50 border-amber-200/50 focus:border-amber-400 focus:ring-amber-400/20"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword" className="text-slate-700">確認密碼</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            className="pl-9 bg-white/50 border-amber-200/50 focus:border-amber-400 focus:ring-amber-400/20"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-11 rounded-full text-lg shadow-lg hover:shadow-amber-500/20 transition-all font-bold bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 border-none text-white mt-4"
                                    disabled={isLoading}
                                >
                                    {isLoading ? '註冊中...' : '立即加入'}
                                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                                </Button>
                            </form>

                            <div className="mt-6 text-center text-sm text-slate-500">
                                已經有帳號？ <Link href="/login"><a className="text-amber-600 font-bold hover:text-amber-700 hover:underline">立即登入</a></Link>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </Layout>
    );
};

export default Register;
