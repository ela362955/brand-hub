import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocation, Link } from 'wouter';
import { motion } from 'framer-motion';
import { User, BookOpen, ArrowRight, Lock } from 'lucide-react';

const Login = () => {
    const [, setLocation] = useLocation();
    const [role, setRole] = useState<'member' | 'lecturer'>('member');
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const roleParam = params.get('role');
        if (roleParam === 'lecturer') {
            setRole('lecturer');
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Mock login delay
        setTimeout(() => {
            setIsLoading(false);

            if (role === 'lecturer') {
                // 模擬權限驗證邏輯：只有特定 Email 才有講師權限
                // 在實際後端中，這裡會檢查資料庫中的 role 欄位
                if (email === 'lecturer@soultrends.io' || email === 'admin@test.com') {
                    localStorage.setItem('soul_user_role', role);
                    localStorage.setItem('soul_user_name', '映彤');
                    alert('身分驗證成功！歡迎回到講師後台。');
                    setLocation('/dashboard');
                } else {
                    alert('登入失敗：該帳號尚未開通「講師」權限。\n\n請確認您已購買講師方案，或改用「會員」身分登入。');
                }
            } else {
                // 會員登入 (模擬總是成功)
                localStorage.setItem('soul_user_role', role);
                localStorage.setItem('soul_user_name', '王小美');
                alert('歡迎回來，親愛的會員！');
                setLocation('/dashboard');
            }
        }, 1500);
    };

    return (
        <Layout>
            <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gradient-to-br from-amber-50/50 via-warm-white to-orange-50/30">
                {/* Background blobs */}
                <div className="absolute top-20 left-10 w-64 h-64 bg-amber-400/20 rounded-full blur-[80px]" />
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-500/10 rounded-full blur-[80px]" />

                <div className="w-full max-w-md relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-serif font-bold mb-2 text-slate-800">歡迎回到靈域共創局</h1>
                            <p className="text-slate-500">請選擇您的身份登入</p>
                        </div>

                        <GlassCard className="p-8 border-amber-200/30 shadow-2xl shadow-amber-900/5">
                            {/* Role Toggle */}
                            <div className="flex p-1 bg-stone-100 rounded-full mb-8 relative">
                                <div
                                    className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-all duration-300 ease-spring"
                                    style={{ left: role === 'member' ? '4px' : 'calc(50%)' }}
                                />
                                <button
                                    onClick={() => setRole('member')}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-full relative z-10 transition-colors ${role === 'member' ? 'text-amber-900' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <User className={`w-4 h-4 ${role === 'member' ? 'text-amber-600' : ''}`} />
                                    會員登入
                                </button>
                                <button
                                    onClick={() => setRole('lecturer')}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-full relative z-10 transition-colors ${role === 'lecturer' ? 'text-amber-900' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <BookOpen className={`w-4 h-4 ${role === 'lecturer' ? 'text-amber-600' : ''}`} />
                                    講師登入
                                </button>
                            </div>

                            {/* Login Form */}
                            <form onSubmit={handleLogin} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-slate-700">電子信箱</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder={role === 'member' ? "member@example.com" : "lecturer@soultrends.io"}
                                        required
                                        className="bg-white/50 border-amber-200/50 focus:border-amber-400 focus:ring-amber-400/20"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="password" className="text-slate-700">密碼</Label>
                                        <a href="#" className="text-xs text-amber-600 hover:text-amber-700 hover:underline">忘記密碼？</a>
                                    </div>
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

                                <Button
                                    type="submit"
                                    className="w-full h-11 rounded-full text-lg shadow-lg hover:shadow-amber-500/20 transition-all font-bold bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 border-none text-white"
                                    disabled={isLoading}
                                >
                                    {isLoading ? '登入中...' : '登入'}
                                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                                </Button>
                            </form>

                            <div className="mt-6 text-center text-sm text-slate-500">
                                {role === 'member' ? (
                                    <>還沒有帳號？ <Link href="/register"><a className="text-amber-600 font-bold hover:text-amber-700 hover:underline">立即註冊</a></Link></>
                                ) : (
                                    <>尚未開通講師權限？ <Link href="/lecturers"><a className="text-amber-600 font-bold hover:text-amber-700 hover:underline">申請成為講師</a></Link></>
                                )}
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </Layout>
    );
};

export default Login;
