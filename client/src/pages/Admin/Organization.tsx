
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function LecturerOrganization() {
    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            <div className="mb-4">
                <h1 className="text-3xl font-bold tracking-tight">組織團隊</h1>
                <p className="text-muted-foreground">查看您的團隊架構與成員</p>
            </div>

            <div className="flex justify-center py-10">
                <div className="flex flex-col items-center gap-8 relative">

                    {/* Upline */}
                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <div className="text-sm text-muted-foreground mb-1">您的推薦人</div>
                        <Card className="w-64 border-indigo-200 bg-indigo-50 shadow-sm">
                            <CardContent className="p-4 flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src="" />
                                    <AvatarFallback className="bg-indigo-200 text-indigo-700">佳興</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-bold text-indigo-900">黃佳興 (總部)</div>
                                    <div className="text-xs text-indigo-600">創辦人</div>
                                </div>
                            </CardContent>
                        </Card>
                        {/* Line down */}
                        <div className="w-0.5 h-8 bg-slate-300"></div>
                    </div>

                    {/* You */}
                    <div className="flex flex-col items-center gap-2 relative z-10">
                        <Card className="w-64 border-emerald-500 border-2 shadow-md">
                            <CardContent className="p-4 flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src="" />
                                    <AvatarFallback className="bg-emerald-600 text-white">映彤</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-bold text-lg">劉映彤 (You)</div>
                                    <div className="text-xs text-muted-foreground">ID: TW516</div>
                                    <div className="text-xs font-bold text-emerald-600 mt-1">本月業績王 👑</div>
                                </div>
                            </CardContent>
                        </Card>
                        {/* Line down */}
                        <div className="w-0.5 h-8 bg-slate-300"></div>
                    </div>

                    {/* Downlines */}
                    <div className="flex gap-8 relative z-10">
                        {/* Connector */}
                        <div className="absolute top-[-32px] left-1/2 -translate-x-1/2 w-[120%] h-8 border-t-2 border-slate-300"></div>
                        <div className="absolute top-[-32px] left-1/2 -translate-x-1/2 w-0.5 h-8 bg-slate-200"></div> {/* Center connector fix */}

                        {/* Downline 1 */}
                        <div className="flex flex-col items-center relative">
                            <div className="w-0.5 h-8 bg-slate-300 absolute top-[-32px]"></div>
                            <Card className="w-48">
                                <CardContent className="p-3 flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback>小美</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-bold text-sm">張小美</div>
                                        <div className="text-xs text-muted-foreground">學員</div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Downline 2 */}
                        <div className="flex flex-col items-center relative">
                            <div className="w-0.5 h-8 bg-slate-300 absolute top-[-32px]"></div>
                            <Card className="w-48">
                                <CardContent className="p-3 flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback>大文</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-bold text-sm">陳大文</div>
                                        <div className="text-xs text-muted-foreground">學員</div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
