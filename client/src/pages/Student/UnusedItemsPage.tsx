import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Package, Clock, Calendar, Loader2 } from "lucide-react";

interface UnusedItem {
    id: number;
    name: string;
    purchaseDate: string;
    expiryDate: string;
    type: string;
    status: string;
}

export default function UnusedItemsPage() {
    const [items, setItems] = useState<UnusedItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUnusedItems();
    }, []);

    async function fetchUnusedItems() {
        try {
            const res = await fetch('/api/enrollments/unused', {
                credentials: 'include'
            });

            if (res.ok) {
                const data = await res.json();
                setItems(data);
            } else if (res.status === 401) {
                setError("請先登入");
            } else {
                setError("無法載入資料");
            }
        } catch (err) {
            console.error(err);
            setError("連線錯誤");
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">購買但還未使用的</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        購買但還未使用的
                    </h1>
                    <p className="text-slate-600">您已購買但尚未開始使用的項目</p>
                </div>

                {error ? (
                    <div className="text-center py-12 text-slate-500">
                        {error}
                        <div className="mt-4">
                            <Button onClick={() => window.location.reload()}>重試</Button>
                        </div>
                    </div>
                ) : (
                    /* Unused Items Grid */
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.length > 0 ? items.map((item) => (
                            <Card key={item.id} className="border-violet-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group">
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                                            <Package className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-slate-800 mb-1">{item.name}</h3>
                                            <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                                                {item.type}
                                            </Badge>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm text-slate-500">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>購買日期：{item.purchaseDate}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4" />
                                            <span>有效期限：{item.expiryDate}</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${item.status === '可使用' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {item.status}
                                        </span>
                                        <Button size="sm" className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white">
                                            開始使用
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )) : (
                            /* Empty State */
                            <Card className="col-span-full border-dashed">
                                <CardContent className="p-12 text-center text-slate-400">
                                    <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>您沒有尚未使用的購買項目</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
