import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Eye, Loader2 } from "lucide-react";

interface Order {
    id: string;
    package: string;
    price: string;
    status: "Completed" | "Refunded" | "Pending";
    date: string;
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchOrders() {
            try {
                const res = await fetch('/api/orders', {
                    credentials: 'include'
                });

                if (!res.ok) {
                    // If not authenticated, show mock data for demo
                    setOrders([
                        { id: "8971", package: "億萬富翁計畫 抵扣使命實體、完全改變", price: "183,000", status: "Completed", date: "2026-01-15" },
                        { id: "8954", package: "億萬富翁計畫", price: "228,000", status: "Refunded", date: "2026-01-10" },
                        { id: "8882", package: "邁向幸福使命 (實體)", price: "30,000", status: "Completed", date: "2025-12-28" },
                        { id: "8430", package: "完全改變 Live版", price: "15,000", status: "Completed", date: "2025-12-05" },
                    ]);
                    return;
                }

                const data = await res.json();
                setOrders(data);
            } catch (err) {
                console.error('Error fetching orders:', err);
                setError('無法載入訂單資料');
            } finally {
                setLoading(false);
            }
        }

        fetchOrders();
    }, []);

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">

            <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                {/* Breadcrumbs */}
                <div className="mb-8 text-sm text-slate-500 flex items-center gap-2">
                    <Link href="/">
                        <span className="hover:text-violet-600 cursor-pointer">首頁</span>
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-slate-800">購買明細</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        購買明細
                    </h1>
                    <p className="text-slate-600">查看您的購買歷史與付款狀態</p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
                        <span className="ml-2 text-slate-500">載入中...</span>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <Card className="border-rose-200 bg-rose-50">
                        <CardContent className="p-6 text-center text-rose-600">
                            {error}
                        </CardContent>
                    </Card>
                )}

                {/* Orders Table */}
                {!loading && !error && (
                    <Card className="border-violet-100 shadow-sm overflow-hidden">
                        <CardHeader className="bg-slate-50 border-b border-slate-100">
                            <CardTitle className="font-serif">訂單記錄</CardTitle>
                            <CardDescription>您的所有購買記錄都在這裡</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {orders.length === 0 ? (
                                <div className="p-12 text-center text-slate-400">
                                    尚無購買紀錄
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
                                            <tr>
                                                <th className="px-6 py-4 font-medium">訂單編號</th>
                                                <th className="px-6 py-4 font-medium">方案名稱</th>
                                                <th className="px-6 py-4 font-medium text-right">價格</th>
                                                <th className="px-6 py-4 font-medium text-center">狀態</th>
                                                <th className="px-6 py-4 font-medium text-right">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {orders.map((order) => (
                                                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4 text-violet-600 font-medium"># {order.id}</td>
                                                    <td className="px-6 py-4 font-medium text-slate-800">{order.package}</td>
                                                    <td className="px-6 py-4 text-right font-mono text-slate-600">NT$ {order.price}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        <Badge variant={order.status === "Completed" ? "default" : "destructive"}
                                                            className={order.status === "Completed" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 shadow-none border-0" : "bg-rose-100 text-rose-700 hover:bg-rose-200 shadow-none border-0"}>
                                                            {order.status === "Completed" ? "已付款" : order.status === "Refunded" ? "已退款" : "待付款"}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-violet-600">
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
