import { Link } from "wouter";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    ChevronDown,
    LogOut,
    MessageSquare,
    ShoppingBag,
    BookOpen,
    ClipboardList,
    Trophy,
    Package,
    Settings
} from "lucide-react";

interface StudentHeaderProps {
    currentPage: "orders" | "courses" | "unused" | "consultations" | "questionnaires" | "achievements" | "profile";
    user: {
        name: string;
        email: string;
        avatar?: string;
    };
}

const MENU_ITEMS = [
    { key: "orders", label: "購買明細", icon: ShoppingBag, href: "/student/orders" },
    { key: "courses", label: "報名的課程", icon: BookOpen, href: "/student/courses" },
    { key: "unused", label: "購買但還未使用的", icon: Package, href: "/student/unused" },
    { key: "consultations", label: "諮詢", icon: MessageSquare, href: "/student/consultations" },
    { key: "questionnaires", label: "問卷表單", icon: ClipboardList, href: "/student/questionnaires" },
    { key: "achievements", label: "推廣成就", icon: Trophy, href: "/student/achievements" },
    { key: "profile", label: "帳號設定", icon: Settings, href: "/student/profile" },
];

export default function StudentHeader({ currentPage, user }: StudentHeaderProps) {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-violet-100 z-50 px-4 md:px-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Link href="/">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 font-serif font-bold text-xl cursor-pointer">
                        靈域共創局
                    </span>
                </Link>
                <span className="text-slate-300">|</span>
                <span className="text-slate-600 font-medium">學員中心</span>
            </div>
            <div className="flex items-center gap-4">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 text-sm text-slate-600 hover:text-violet-600 transition-colors cursor-pointer outline-none">
                            <div className="h-8 w-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold">
                                {user.avatar || (user.name ? user.name[0] : 'U')}
                            </div>
                            <span className="hidden md:inline">{user.email}</span>
                            <ChevronDown className="h-4 w-4" />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-64 p-2">
                        <DropdownMenuLabel className="font-normal p-3">
                            <div className="flex flex-col gap-1">
                                <p className="font-bold text-slate-800">{user.name}</p>
                                <p className="text-sm text-slate-500">{user.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {MENU_ITEMS.map((item) => (
                            <DropdownMenuItem key={item.key} asChild className={`cursor-pointer py-3 px-3 ${currentPage === item.key ? 'bg-violet-50' : ''}`}>
                                <Link href={item.href} className="w-full flex items-center gap-3">
                                    <item.icon className={`h-4 w-4 ${currentPage === item.key ? 'text-violet-600' : 'text-slate-500'}`} />
                                    <span className={currentPage === item.key ? 'text-violet-700 font-medium' : ''}>{item.label}</span>
                                </Link>
                            </DropdownMenuItem>
                        ))}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild className="cursor-pointer py-3 px-3 text-rose-600 focus:text-rose-700">
                            <Link href="/" className="w-full flex items-center gap-3">
                                <LogOut className="h-4 w-4" />
                                <span>登出</span>
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
