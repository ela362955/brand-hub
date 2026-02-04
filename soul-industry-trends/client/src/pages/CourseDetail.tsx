import React from 'react';
import { useRoute } from 'wouter';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { REGISTRATION_COURSES, FREE_COURSES } from '@/lib/courseData';
import { Calendar, Clock, MapPin, User, ChevronLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Link } from 'wouter';

const CourseDetail = () => {
    // Determine which route pattern matched to extract the ID
    const [matchEvent, paramsEvent] = useRoute("/events/:id");
    const [matchCourse, paramsCourse] = useRoute("/courses/:id");
    const [matchWorkshop, paramsWorkshop] = useRoute("/workshops/:id");

    // Get the ID from whichever route matched
    const id = paramsEvent?.id || paramsCourse?.id || paramsWorkshop?.id;

    const { addToCart } = useCart();

    // 1. Find the course in the data
    // Search both updated arrays
    const allCourses = [...REGISTRATION_COURSES, ...FREE_COURSES];

    // Support finding by ID directly OR by slug url ending
    const course = allCourses.find(c => c.id === id || c.detailUrl.endsWith(`/${id}`));

    if (!course) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-24 text-center">
                    <h2 className="text-2xl font-bold mb-4">找不到此活動</h2>
                    <Link href="/products">
                        <a className="text-amber-600 hover:underline">返回活動列表</a>
                    </Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="bg-slate-50 min-h-screen py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-6">
                        <Link href="/products#courses">
                            <a className="inline-flex items-center text-slate-500 hover:text-amber-600 transition-colors">
                                <ChevronLeft className="w-4 h-4 mr-1" />
                                返回課程列表
                            </a>
                        </Link>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Main Content */}
                        <div className="flex-1">
                            <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                                {course.title}
                            </h1>

                            <div className="flex flex-wrap gap-3 mb-8">
                                {course.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-bold">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <GlassCard className="p-8 mb-8 border-none shadow-lg">
                                <h3 className="text-xl font-bold mb-6 border-b border-gray-100 pb-2">活動資訊</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-600">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-700">日期</div>
                                            <div className="text-slate-600">{course.date || `${course.startDate} ~ ${course.endDate}`}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 text-orange-600">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-700">時間</div>
                                            <div className="text-slate-600">{course.time || '詳見說明'}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-600">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-700">講師</div>
                                            <div className="text-slate-600">{course.instructor}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 text-green-600">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-700">地點</div>
                                            <div className="text-slate-600">
                                                {course.tags.includes('線上') ? 'Zoom 線上直播' : '台北市活動中心 (詳細地址將於報名後通知)'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>

                            <div className="prose prose-slate max-w-none">
                                <h3 className="text-2xl font-bold mb-4">關於這堂課</h3>
                                <p className="text-lg leading-relaxed text-slate-600 mb-6">
                                    {course.description || course.packageInfo?.description || '這是一場深度探索內在的旅程，透過專業引導與實作，協助你突破目前的生命瓶頸。'}
                                </p>

                                {course.packageInfo && (
                                    <div className="bg-amber-50 p-6 rounded-lg mb-6">
                                        <h4 className="font-bold text-amber-900 mb-2">套課內容</h4>
                                        <p>總堂數：{course.packageInfo.totalSessions} 堂</p>
                                        <p>優惠說明：{course.packageInfo.discount}</p>
                                    </div>
                                )}

                                <h3 className="text-2xl font-bold mb-4">適合對象</h3>
                                <ul className="list-disc pl-5 space-y-2 text-slate-600 mb-8">
                                    <li>渴望在生活中找到更深層意義的人</li>
                                    <li>正面臨轉職、關係改變等生命轉折點的探索者</li>
                                    <li>希望透過系統化工具認識自我天賦的學習者</li>
                                    <li>想在 2026 火馬年掌握先機的行動者</li>
                                </ul>
                            </div>
                        </div>

                        {/* Sidebar / CTA */}
                        <div className="lg:w-1/3">
                            <div className="sticky top-24">
                                <GlassCard className="p-6 border-t-4 border-t-amber-500 shadow-xl">
                                    <div className="mb-6 text-center">
                                        <span className="text-sm text-slate-500 block mb-1">活動費用</span>
                                        {course.price === 0 ? (
                                            <span className="text-4xl font-bold text-emerald-600">免費</span>
                                        ) : (
                                            <div className="flex items-center justify-center gap-2">
                                                <span className="text-4xl font-bold text-amber-600">
                                                    ${course.price.toLocaleString()}
                                                </span>
                                                {course.originalPrice && (
                                                    <span className="text-lg text-slate-400 line-through">
                                                        ${course.originalPrice.toLocaleString()}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <Button
                                            className="w-full h-12 text-lg rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-200"
                                            onClick={() => addToCart({
                                                id: course.id,
                                                name: course.title,
                                                price: course.price,
                                                description: `${course.instructor} | ${course.date || course.startDate || ''}`,
                                                lecturerId: course.instructorId || 'rouan',
                                                lecturerName: course.instructor || '歐陽柔安',
                                                type: 'course'
                                            })}
                                        >
                                            {course.price > 0 ? '加入購物車' : '立即免費報名'}
                                        </Button>

                                        <div className="text-xs text-center text-slate-400 mt-4">
                                            {course.price > 0 ? '完成付款後，我們將寄送課程連結至您的信箱。' : '名額有限，請盡速報名。'}
                                        </div>
                                    </div>
                                </GlassCard>

                                <div className="mt-6 p-4 bg-white/50 rounded-lg text-xs text-slate-500 leading-relaxed">
                                    <p className="font-bold mb-2">注意事項：</p>
                                    <ul className="list-disc pl-4 space-y-1">
                                        <li>本活動若遇不可抗力因素，主辦單位保留變更權利。</li>
                                        <li>線上課程建議準備安靜的空間與穩定的網路。</li>
                                        <li>退費規則請參閱平台服務條款。</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default CourseDetail;
