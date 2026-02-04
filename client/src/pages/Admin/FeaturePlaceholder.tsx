
import { Button } from "@/components/ui/button";
import { Construction } from "lucide-react";
import { useLocation } from "wouter";

export default function FeaturePlaceholder({ title }: { title: string }) {
    const [, setLocation] = useLocation();

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
            <div className="bg-slate-100 p-6 rounded-full mb-6">
                <Construction className="h-12 w-12 text-slate-400" />
            </div>
            <h1 className="text-2xl font-bold mb-2">{title}</h1>
            <p className="text-muted-foreground max-w-md mb-8">
                此功能系統正在建置中。我們正在為加盟者與講師打造專屬的自動化工具。
            </p>
            <Button onClick={() => setLocation("/admin")}>返回主控台</Button>
        </div>
    );
}
