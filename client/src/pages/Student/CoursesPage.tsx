import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import StudentHeader from "@/components/StudentHeader";
import { ChevronRight, Sparkles, PlayCircle, Clock, Search, Loader2 } from "lucide-react";

interface Course {
    id: number;
    eventId: number;
    title: string;
    description: string;
    image: string;
    type: string;
    status: string;
    lecturer: string;
    startTime: string;
    endTime: string;
}

function CourseCard({ course }: { course: Course }) {
    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-violet-100 transition-all duration-300 hover:-translate-y-1">
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-violet-700 shadow-sm">
                    {course.type}
                </div>
            </div>
            <div className="p-6 space-y-4">
                <h3 className="font-bold text-lg text-slate-800 line-clamp-2 leading-tight group-hover:text-violet-700 transition-colors">
                    {course.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-2">
                    {course.description}
                </p>
                <div className="pt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {new Date(course.startTime).toLocaleDateString('zh-TW')}
                    </span>
                    <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-emerald-200 shadow-md">
                        觀看 (View)
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchCourses();
    }, []);

    async function fetchCourses() {
        try {
            const res = await fetch('/api/enrollments', {
                credentials: 'include'
            });

            if (res.ok) {
                const data = await res.json();
                setCourses(data);
            } else if (res.status === 401) {
                setError("請先登入");
            } else {
                setError("無法載入課程資料");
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
                    <span className="font-medium text-slate-800">報名的課程</span>
                </div>

                {/* Page Title */}
                <div className="mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-700 to-fuchsia-600 mb-2">
                        報名的課程
                    </h1>
                    <p className="text-slate-600">您已報名參加的所有課程與工作坊</p>
                </div>

                {error ? (
                    <div className="text-center py-12 text-slate-500">
                        {error}
                        <div className="mt-4">
                            <Button onClick={() => window.location.reload()}>重試</Button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {/* 限時工作坊 */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <Sparkles className="h-5 w-5 text-fuchsia-500" />
                                <h2 className="text-2xl font-serif font-bold text-slate-800">限時工作坊</h2>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {courses.filter(c => c.type === "限時工作坊").length > 0 ? (
                                    courses.filter(c => c.type === "限時工作坊").map(course => (
                                        <CourseCard key={course.id} course={course} />
                                    ))
                                ) : (
                                    <div className="col-span-full py-8 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                                        尚無報名的工作坊
                                    </div>
                                )}
                            </div>
                        </div>

                        <Separator className="bg-violet-100" />

                        {/* 錄播線上課 */}
                        <div>
                            <div className="flex items-center gap-2 mb-6">
                                <PlayCircle className="h-5 w-5 text-violet-500" />
                                <h2 className="text-2xl font-serif font-bold text-slate-800">錄播線上課</h2>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {courses.filter(c => c.type === "錄播線上課").map(course => (
                                    <CourseCard key={course.id} course={course} />
                                ))}
                                {/* Empty State Placeholder for more courses */}
                                <div className="border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center hover:border-violet-300 transition-colors cursor-pointer group h-full min-h-[300px]">
                                    <div className="h-12 w-12 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mb-4 group-hover:bg-violet-50 group-hover:text-violet-500">
                                        <Search className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-bold text-slate-600 group-hover:text-violet-600">探索更多課程</h3>
                                    <p className="text-slate-400 text-sm mt-2">瀏覽課程目錄，發現新的學習旅程</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
