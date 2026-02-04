
import { ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";
import StudentHeader from "@/components/StudentHeader";
import { Loader2 } from "lucide-react";
import { useLocation } from "wouter";

interface StudentLayoutProps {
    children: ReactNode;
    currentPage: "orders" | "courses" | "unused" | "consultations" | "questionnaires" | "achievements" | "profile";
}

export default function StudentLayout({ children, currentPage }: StudentLayoutProps) {
    const { user, loading } = useAuth();
    const [, setLocation] = useLocation();

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#FDFBF7]">
                <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
            </div>
        );
    }

    if (!user) {
        // Redirect logic can be handled here or by protected route wrapper
        // For better UX during load, we might want to redirect inside useEffect
        // But render-time redirect is safe in this structure if we return null
        setTimeout(() => setLocation("/admin/login"), 0);
        return null;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] font-sans">
            <StudentHeader currentPage={currentPage as any} user={user} />
            {children}
        </div>
    );
}
