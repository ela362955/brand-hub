
import { AppSidebar } from "@/components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import NotificationBell from "@/components/NotificationBell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [location, setLocation] = useLocation();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for token
        const token = localStorage.getItem("token");
        if (!token) {
            if (location !== "/admin/login") {
                setLocation("/admin/login");
            }
            setIsLoading(false);
            return;
        }

        // Verify token (Simple check, ideally verify with /api/auth/me)
        fetch("/api/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                if (res.ok) {
                    setIsAuthenticated(true);
                } else {
                    localStorage.removeItem("token");
                    if (location !== "/admin/login") {
                        setLocation("/admin/login");
                    }
                }
            })
            .catch(() => {
                localStorage.removeItem("token");
                setLocation("/admin/login");
            })
            .finally(() => setIsLoading(false));

    }, [location, setLocation]);

    if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

    // Allow login page to render without layout if not authenticated
    if (location === "/admin/login") {
        return children;
    }

    if (!isAuthenticated) return null;

    return (
        <SidebarProvider defaultOpen={true}>
            <div className="flex h-screen w-full overflow-hidden bg-slate-50">
                <AppSidebar />
                <SidebarInset className="flex-1 flex flex-col h-full overflow-hidden">
                    <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white px-4 sticky top-0 z-10">
                        <SidebarTrigger className="-ml-1" />
                        <Separator orientation="vertical" className="mr-2 h-4" />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem>
                                    <BreadcrumbLink href="/admin">Admin</BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                                <BreadcrumbItem>
                                    <BreadcrumbPage>Dashboard</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                        {/* Spacer */}
                        <div className="flex-1" />
                        {/* Notification Bell */}
                        <NotificationBell />
                    </header>
                    <div className="flex-1 overflow-y-auto p-4 md:p-8">
                        {children}
                    </div>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
}
