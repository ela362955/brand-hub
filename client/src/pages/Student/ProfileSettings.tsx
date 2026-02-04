
import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, User, Settings as SettingsIcon, LogOut, CheckCircle, AlertCircle } from "lucide-react";

export default function ProfileSettings() {
    const { user, loading, logout, googleLogin, lineLogin } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || "");

    // Mock binding status
    const [googleBound, setGoogleBound] = useState(false);
    const [lineBound, setLineBound] = useState(false);

    if (loading) return null; // or loading spinner

    const handleSaveProfile = () => {
        // Call API to update profile
        alert("個人資料已更新 (模擬)");
        setIsEditing(false);
    };

    const handleGoogleBind = async () => {
        await googleLogin();
        setGoogleBound(true);
    };

    const handleLineBind = async () => {
        await lineLogin();
        setLineBound(true);
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">
            <div className="pt-24 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">帳號設定</span>
                </div>

                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        帳號設定
                    </h1>
                    <p className="text-slate-600">管理您的個人資料與連結帳號</p>
                </div>

                <div className="space-y-8">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl flex items-center gap-2">
                                <User className="h-5 w-5 text-violet-500" />
                                基本資料
                            </CardTitle>
                            <CardDescription>您的個人識別資訊</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="h-20 w-20 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-2xl">
                                    {user?.avatar || (user?.name ? user.name[0] : 'U')}
                                </div>
                                <div>
                                    <div className="font-bold text-lg text-slate-800">{user?.name}</div>
                                    <div className="text-slate-500">{user?.email}</div>
                                    <div className="mt-2">
                                        <Badge variant="outline" className="text-violet-600 border-violet-200 bg-violet-50">
                                            學員會員
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            <Separator className="my-4" />

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email (帳號)</Label>
                                    <Input id="email" value={user?.email} disabled className="bg-slate-50" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="name">顯示名稱</Label>
                                    <Input
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        disabled={!isEditing}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                {isEditing ? (
                                    <div className="flex gap-2">
                                        <Button variant="outline" onClick={() => setIsEditing(false)}>取消</Button>
                                        <Button onClick={handleSaveProfile} className="bg-violet-600 hover:bg-violet-700">儲存變更</Button>
                                    </div>
                                ) : (
                                    <Button variant="outline" onClick={() => setIsEditing(true)}>編輯資料</Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Social Binding */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl flex items-center gap-2">
                                <SettingsIcon className="h-5 w-5 text-fuchsia-500" />
                                帳號綁定 (第三方登入)
                            </CardTitle>
                            <CardDescription>綁定社群帳號，登入更快速方便</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Google */}
                            <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-white border rounded-full flex items-center justify-center shadow-sm">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path
                                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                                fill="#4285F4"
                                            />
                                            <path
                                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                                fill="#34A853"
                                            />
                                            <path
                                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                                fill="#FBBC05"
                                            />
                                            <path
                                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                                fill="#EA4335"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="font-medium text-slate-800">Google</div>
                                        <div className="text-xs text-slate-500">
                                            {googleBound ? "已連結" : "尚未連結"}
                                        </div>
                                    </div>
                                </div>
                                {googleBound ? (
                                    <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 pointer-events-none">
                                        <CheckCircle className="h-4 w-4 mr-1" /> 已綁定
                                    </Button>
                                ) : (
                                    <Button variant="outline" size="sm" onClick={handleGoogleBind}>
                                        連結帳號
                                    </Button>
                                )}
                            </div>

                            {/* LINE */}
                            <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-[#00C300] rounded-full flex items-center justify-center shadow-sm text-white font-bold text-xs">
                                        LINE
                                    </div>
                                    <div>
                                        <div className="font-medium text-slate-800">LINE</div>
                                        <div className="text-xs text-slate-500">
                                            {lineBound ? "已連結" : "尚未連結"}
                                        </div>
                                    </div>
                                </div>
                                {lineBound ? (
                                    <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 pointer-events-none">
                                        <CheckCircle className="h-4 w-4 mr-1" /> 已綁定
                                    </Button>
                                ) : (
                                    <Button variant="outline" size="sm" onClick={handleLineBind}>
                                        連結帳號
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-center pt-8">
                        <Button variant="ghost" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50" onClick={logout}>
                            <LogOut className="h-4 w-4 mr-2" />
                            登出帳號
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
