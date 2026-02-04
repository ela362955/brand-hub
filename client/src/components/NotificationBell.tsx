import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Bell, ShoppingBag, Calendar, MessageSquare, Check, CheckCheck } from "lucide-react";

interface Notification {
    id: number;
    type: string;
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
    metadata: Record<string, any>;
}

export default function NotificationBell() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(false);

    // 取得通知列表
    async function fetchNotifications() {
        try {
            const res = await fetch('/api/notifications', {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setNotifications(data);
            }
        } catch (err) {
            console.error('Error fetching notifications:', err);
        }
    }

    // 取得未讀數量
    async function fetchUnreadCount() {
        try {
            const res = await fetch('/api/notifications/unread-count', {
                credentials: 'include'
            });
            if (res.ok) {
                const data = await res.json();
                setUnreadCount(data.count);
            }
        } catch (err) {
            console.error('Error fetching unread count:', err);
        }
    }

    // 標記單則通知為已讀
    async function markAsRead(id: number) {
        try {
            await fetch(`/api/notifications/${id}/read`, {
                method: 'PATCH',
                credentials: 'include'
            });
            setNotifications(prev =>
                prev.map(n => n.id === id ? { ...n, read: true } : n)
            );
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) {
            console.error('Error marking as read:', err);
        }
    }

    // 全部標記為已讀
    async function markAllAsRead() {
        try {
            await fetch('/api/notifications/read-all', {
                method: 'PATCH',
                credentials: 'include'
            });
            setNotifications(prev => prev.map(n => ({ ...n, read: true })));
            setUnreadCount(0);
        } catch (err) {
            console.error('Error marking all as read:', err);
        }
    }

    // 初始載入 + 輪詢
    useEffect(() => {
        fetchNotifications();
        fetchUnreadCount();

        // 每 30 秒輪詢一次
        const interval = setInterval(() => {
            fetchUnreadCount();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // 取得通知圖標
    function getIcon(type: string) {
        switch (type) {
            case 'order':
                return <ShoppingBag className="h-4 w-4 text-emerald-500" />;
            case 'enrollment':
                return <Calendar className="h-4 w-4 text-violet-500" />;
            case 'consultation':
                return <MessageSquare className="h-4 w-4 text-fuchsia-500" />;
            default:
                return <Bell className="h-4 w-4 text-slate-400" />;
        }
    }

    // 格式化時間
    function formatTime(isoString: string) {
        const date = new Date(isoString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return '剛剛';
        if (minutes < 60) return `${minutes} 分鐘前`;
        if (hours < 24) return `${hours} 小時前`;
        if (days < 7) return `${days} 天前`;
        return date.toLocaleDateString('zh-TW');
    }

    return (
        <DropdownMenu onOpenChange={(open) => { if (open) fetchNotifications(); }}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5 text-slate-600" />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center font-bold">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
                <DropdownMenuLabel className="flex items-center justify-between">
                    <span className="font-bold">通知</span>
                    {unreadCount > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto py-1 px-2 text-xs text-violet-600 hover:text-violet-700"
                            onClick={(e) => { e.preventDefault(); markAllAsRead(); }}
                        >
                            <CheckCheck className="h-3 w-3 mr-1" />
                            全部已讀
                        </Button>
                    )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                {notifications.length === 0 ? (
                    <div className="py-8 text-center text-slate-400 text-sm">
                        <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        暫無通知
                    </div>
                ) : (
                    notifications.slice(0, 10).map((notification) => (
                        <DropdownMenuItem
                            key={notification.id}
                            className={`p-3 cursor-pointer flex items-start gap-3 ${!notification.read ? 'bg-violet-50/50' : ''}`}
                            onClick={() => { if (!notification.read) markAsRead(notification.id); }}
                        >
                            <div className="flex-shrink-0 mt-1">
                                {getIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className={`font-medium text-sm ${!notification.read ? 'text-slate-900' : 'text-slate-600'}`}>
                                        {notification.title}
                                    </span>
                                    {!notification.read && (
                                        <span className="h-2 w-2 rounded-full bg-violet-500 flex-shrink-0" />
                                    )}
                                </div>
                                <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                                    {notification.message}
                                </p>
                                <span className="text-xs text-slate-400 mt-1 block">
                                    {formatTime(notification.createdAt)}
                                </span>
                            </div>
                        </DropdownMenuItem>
                    ))
                )}

                {notifications.length > 10 && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild className="cursor-pointer justify-center text-violet-600 font-medium">
                            <Link href="/admin/notifications">查看所有通知</Link>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
