
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Home, LogOut, Settings, Grid, TrendingUp, Users, Laptop, CalendarCheck, CalendarDays, FileText, CreditCard, Clock } from "lucide-react";
import { Link, useLocation } from "wouter";

export function AppSidebar() {
    const [, setLocation] = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("token");
        setLocation("/admin/login");
    };

    return (
        <Sidebar>
            <SidebarHeader>
                <div className="px-4 py-2 font-bold text-xl">品牌管理中心</div>
            </SidebarHeader>
            <SidebarContent>
                {/* Group 1: Applications */}
                <SidebarGroup>
                    <SidebarGroupLabel>應用程式</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin">
                                        <Home />
                                        <span>主控台 (Dashboard)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/">
                                        <Settings />
                                        <span>查看前台網站</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Group 2: Lecturer Zone */}
                <SidebarGroup>
                    <SidebarGroupLabel>合作講師專區</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/performance">
                                        <TrendingUp />
                                        <span>我的業績 (Performance)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/organization">
                                        <Users />
                                        <span>組織團隊 (Team)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* Group 3: Features */}
                <SidebarGroup>
                    <SidebarGroupLabel>功能服務 (Features)</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/personal-page">
                                        <Laptop />
                                        <span>個人頁面 (Personal Page)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/availability">
                                        <Clock />
                                        <span>時段管理 (Availability)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/booking">
                                        <CalendarCheck />
                                        <span>活動預約 (Booking)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/calendar">
                                        <CalendarDays />
                                        <span>行事曆 (Calendar)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/forms">
                                        <FileText />
                                        <span>報名表單 (Forms)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/payments">
                                        <CreditCard />
                                        <span>線上金流 (Payments)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/admin/users">
                                        <Users />
                                        <span>會員名單 (Members)</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleLogout}>
                            <LogOut />
                            <span>登出</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
