
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ShoppingBag, Eye, MessageSquare, CreditCard, ChevronDown, Calendar as CalendarIcon } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock Data
const chartData = [
    { name: "Jan", total: 1500 },
    { name: "Feb", total: 2300 },
    { name: "Mar", total: 3400 },
    { name: "Apr", total: 2900 },
    { name: "May", total: 4500 },
    { name: "Jun", total: 3200 },
    { name: "Jul", total: 4800 },
];

const sparklineData1 = [
    { value: 10 }, { value: 15 }, { value: 12 }, { value: 20 }, { value: 18 }, { value: 25 }, { value: 22 }
];

const sparklineData2 = [
    { value: 22 }, { value: 18 }, { value: 25 }, { value: 20 }, { value: 28 }, { value: 24 }, { value: 30 }
];

const recentOrders = [
    { id: "#2020", date: "13 Jan 2026 at 10:12 am", customer: "Macaulay Culkin", payment: "Paid", fulfillment: "Fulfilled", total: "$323.00" },
    { id: "#2019", date: "12 Jan 2026 at 09:30 am", customer: "Jennifer Lawrence", payment: "Pending", fulfillment: "Unfulfilled", total: "$120.50" },
    { id: "#2018", date: "11 Jan 2026 at 04:45 pm", customer: "Tom Hanks", payment: "Paid", fulfillment: "Fulfilled", total: "$85.00" },
];

export default function AdminDashboard() {
    return (
        <div className="flex flex-col gap-6 p-2 md:p-6 bg-slate-50/50 min-h-screen">
            {/* Top Bar */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
                    <p className="text-muted-foreground">Welcome back to your admin dashboard.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="gap-2 bg-white">
                        <CalendarIcon className="h-4 w-4" />
                        Last 30 days
                    </Button>
                </div>
            </div>

            {/* Stats Cards Row */}
            <div className="grid gap-4 md:grid-cols-3">
                {/* Card 1 */}
                <Card className="shadow-sm border-none bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-4xl font-bold">24</CardTitle>
                            <CardDescription className="text-sm font-medium mt-1">Unfulfilled Orders</CardDescription>
                        </div>
                        <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                            <ShoppingBag className="h-6 w-6" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Button size="sm" variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-200 h-6 text-xs px-2 rounded-full">
                            Trial, 12 days left
                        </Button>
                    </CardContent>
                </Card>

                {/* Card 2 */}
                <Card className="shadow-sm border-none bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-4xl font-bold">810</CardTitle>
                            <CardDescription className="text-sm font-medium mt-1">Product's Views</CardDescription>
                        </div>
                        <div className="h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                            <Eye className="h-6 w-6" />
                        </div>
                    </CardHeader>
                </Card>

                {/* Card 3 */}
                <Card className="shadow-sm border-none bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div>
                            <CardTitle className="text-4xl font-bold">40</CardTitle>
                            <CardDescription className="text-sm font-medium mt-1">New Messages</CardDescription>
                        </div>
                        <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                            <MessageSquare className="h-6 w-6" />
                        </div>
                    </CardHeader>
                </Card>
            </div>

            {/* Main Content Split */}
            <div className="grid gap-4 md:grid-cols-7 lg:grid-cols-7">

                {/* Left Column (Stats) */}
                <div className="col-span-7 md:col-span-2 flex flex-col gap-4">
                    <Card className="shadow-sm border-none bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Current Balance</CardTitle>
                            <div className="text-2xl font-bold">$6,586.40 <span className="text-xs text-emerald-500 bg-emerald-50 px-1 rounded">+25%</span></div>
                        </CardHeader>
                        <CardContent className="h-[80px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={sparklineData1}>
                                    <Area type="monotone" dataKey="value" stroke="#10b981" fill="#d1fae5" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm border-none bg-white">
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total orders this month</CardTitle>
                            <div className="text-2xl font-bold">24 <span className="text-xs text-rose-500 bg-rose-50 px-1 rounded">-11%</span></div>
                        </CardHeader>
                        <CardContent className="h-[80px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={sparklineData2}>
                                    <Area type="monotone" dataKey="value" stroke="#f43f5e" fill="#ffe4e6" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Upgrade Promo Card */}
                    <Card className="bg-gradient-to-br from-pink-100 to-rose-50 border-none shadow-sm relative overflow-hidden">
                        <CardContent className="pt-6 relative z-10 flex flex-col items-center text-center gap-4">
                            <div className="h-24 w-full bg-[url('https://cdn-icons-png.flaticon.com/512/4127/4127281.png')] bg-contain bg-no-repeat bg-center opacity-80"></div>
                            <div>
                                <h3 className="font-semibold text-rose-900">Set Business account to explore premium features</h3>
                            </div>
                            <Button className="w-full bg-rose-500 hover:bg-rose-600 text-white shadow-rose-200 shadow-lg">Upgrade for Business</Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column (Main Chart) */}
                <div className="col-span-7 md:col-span-5">
                    <Card className="h-full shadow-sm border-none bg-white">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Earnings Summary</CardTitle>
                            </div>
                            <div className="flex gap-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">Top Order</p>
                                    <p className="text-lg font-bold text-indigo-600">$3,980.00</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Average Order</p>
                                    <p className="text-lg font-bold text-slate-700">$247.00</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[350px] w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: "#1e293b", color: "#fff", borderRadius: "8px", border: "none" }}
                                            itemStyle={{ color: "#fff" }}
                                        />
                                        <Area type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center mt-6 gap-2">
                                <Button variant="ghost" className="text-xs h-8 text-muted-foreground">One Week</Button>
                                <Button variant="ghost" className="text-xs h-8 text-muted-foreground">One Month</Button>
                                <Button variant="ghost" className="text-xs h-8 text-muted-foreground">Three Months</Button>
                                <Button className="text-xs h-8 bg-indigo-600 hover:bg-indigo-700">One Year</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Recent Orders Table */}
            <Card className="shadow-sm border-none bg-white">
                <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="w-[100px]">Order</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead>Fulfillment</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentOrders.map((order) => (
                                <TableRow key={order.id} className="cursor-pointer hover:bg-slate-50">
                                    <TableCell className="font-medium text-indigo-600">{order.id}</TableCell>
                                    <TableCell className="text-muted-foreground">{order.date}</TableCell>
                                    <TableCell className="font-medium">{order.customer}</TableCell>
                                    <TableCell>
                                        <Badge variant={order.payment === "Paid" ? "secondary" : "outline"} className={order.payment === "Paid" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none" : "text-amber-600 bg-amber-50 border-amber-200"}>
                                            {order.payment}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={order.fulfillment === "Fulfilled" ? "bg-indigo-50 text-indigo-700 border-indigo-200" : "bg-slate-100 text-slate-600 border-slate-200"}>
                                            {order.fulfillment}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-bold">{order.total}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                                            <ChevronDown className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
