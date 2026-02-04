import React, { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import {
    MapPin,
    Globe,
    Facebook,
    Instagram,
    Youtube,
    BookOpen,
    Users,
    Star,
    CheckCircle2,
    Share2,
    MessageCircle,
    Calendar,
    ArrowRight
} from 'lucide-react';

import { LECTURERS, Lecturer } from '@/data/lecturers';

const LecturerDetail = () => {
    const [match, params] = useRoute("/lecturers/:id");
    const [lecturer, setLecturer] = useState<Lecturer | null>(null);

    useEffect(() => {
        if (params?.id) {
            const foundCallback = LECTURERS.find(l => l.id === params.id);
            setLecturer(foundCallback || null);
        }
    }, [params]);


    if (!lecturer) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading or Lecturer Not Found...</div>;

    return (
        <Layout>
            {/* Cover Image */}
            <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/30 z-10" />
                <img
                    src={lecturer.cover || "https://images.unsplash.com/photo-1518602164578-cd0074062767?q=80&w=2070&auto=format&fit=crop"}
                    alt="Cover"
                    className="w-full h-full object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900/80 to-transparent z-20" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-30 -mt-32 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Sidebar: Profile Info */}
                    <div className="lg:col-span-4">
                        <GlassCard className="p-6 md:p-8 text-center sticky top-24 border-t-4 border-t-amber-500">
                            {/* Avatar */}
                            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto -mt-20 md:-mt-24 mb-6 rounded-full p-1.5 bg-white shadow-xl">
                                <div className="w-full h-full rounded-full overflow-hidden bg-slate-200">
                                    <img
                                        src={lecturer.avatar}
                                        alt={lecturer.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${lecturer.name}&background=random`
                                        }}
                                    />
                                </div>
                                <div className="absolute bottom-2 right-2 p-2 bg-green-500 rounded-full border-4 border-white" title="Verified Lecturer">
                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                </div>
                            </div>

                            {/* Basic Info */}
                            <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-1">{lecturer.name}</h1>
                            <p className="text-amber-600 font-bold mb-4">{lecturer.title}</p>

                            <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">
                                "{lecturer.slogan}"
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap justify-center gap-2 mb-8">
                                {lecturer.tags.map((tag: string, idx: number) => (
                                    <span key={idx} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                <Button className="bg-amber-600 hover:bg-amber-700 text-white w-full">
                                    <Calendar className="w-4 h-4 mr-2" />
                                    預約諮詢
                                </Button>
                                <Button className="bg-slate-900 hover:bg-slate-800 text-white w-full">
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    私訊導師
                                </Button>
                            </div>

                            <hr className="border-slate-100 my-6" />

                            {/* Stats Row */}
                            <div className="flex justify-between text-center px-2">
                                <div>
                                    <div className="font-serif font-bold text-xl text-slate-800">{lecturer.stats.students}</div>
                                    <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">學員</div>
                                </div>
                                <div>
                                    <div className="font-serif font-bold text-xl text-slate-800">{lecturer.stats.courses}</div>
                                    <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">課程</div>
                                </div>
                                <div>
                                    <div className="font-serif font-bold text-xl text-slate-800 flex items-center justify-center gap-1">
                                        {lecturer.stats.rating} <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                    </div>
                                    <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">評分</div>
                                </div>
                            </div>

                            <hr className="border-slate-100 my-6" />

                            {/* Social Links */}
                            <div className="flex justify-center gap-4 text-slate-400">
                                {lecturer.social.web && <a href={lecturer.social.web} target="_blank" rel="noreferrer" className="hover:text-amber-600 transition-colors"><Globe className="w-5 h-5" /></a>}
                                {lecturer.social.fb && <a href={lecturer.social.fb} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors"><Facebook className="w-5 h-5" /></a>}
                                {lecturer.social.ig && <a href={lecturer.social.ig} target="_blank" rel="noreferrer" className="hover:text-pink-600 transition-colors"><Instagram className="w-5 h-5" /></a>}
                                {lecturer.social.yt && <a href={lecturer.social.yt} target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors"><Youtube className="w-5 h-5" /></a>}
                            </div>
                        </GlassCard>
                    </div>

                    {/* Right Content */}
                    <div className="lg:col-span-8 space-y-8 mt-24">
                        {/* About Section */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                                <Users className="w-6 h-6 text-amber-500" />
                                關於導師
                            </h2>
                            <GlassCard className="p-8 bg-white/80">
                                <p className="text-slate-600 leading-relaxed text-lg mb-6">
                                    {lecturer.bio}
                                </p>
                                <div className="prose prose-slate prose-amber max-w-none">
                                    {/* Typical setup for rendering markdown/rich text */}
                                    {lecturer.detail.split('\n').map((line: string, i: number) => {
                                        if (line.trim().startsWith('###')) return <h3 key={i} className="text-xl font-bold text-slate-800 mt-6 mb-3">{line.replace('###', '')}</h3>;
                                        if (line.trim().startsWith('-')) return <li key={i} className="ml-4 text-slate-600">{line.replace('-', '')}</li>;
                                        return <p key={i} className="text-slate-600 leading-relaxed mb-4">{line}</p>;
                                    })}
                                </div>
                            </GlassCard>
                        </div>

                        {/* Courses Section */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <h2 className="text-2xl font-serif font-bold text-slate-800 flex items-center gap-2">
                                    <BookOpen className="w-6 h-6 text-amber-500" />
                                    開設課程與服務
                                </h2>
                                <Button variant="ghost" className="text-slate-500 hover:text-amber-600">查看全部 <ArrowRight className="w-4 h-4 ml-1" /></Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {lecturer.courses.map((course: any) => (
                                    <motion.div
                                        key={course.id}
                                        whileHover={{ y: -5 }}
                                        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden border border-slate-100 group"
                                    >
                                        <div className="aspect-video bg-slate-200 relative overflow-hidden">
                                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-800 uppercase tracking-wider">
                                                {course.type}
                                            </div>
                                            {/* Placeholder Image */}
                                            <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-400">
                                                <BookOpen className="w-12 h-12 opacity-50" />
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-amber-600 transition-colors line-clamp-1">{course.title}</h3>
                                            <div className="flex items-center gap-2 mb-4">
                                                <div className="flex text-amber-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'fill-current' : 'text-slate-200'}`} />
                                                    ))}
                                                </div>
                                                <span className="text-xs text-slate-400">({course.reviewCount})</span>
                                            </div>
                                            <div className="flex justify-between items-center border-t border-slate-50 pt-4 mt-2">
                                                <span className="font-mono font-bold text-xl text-slate-900">${course.price.toLocaleString()}</span>
                                                <Button size="sm" variant="outline" className="group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all">
                                                    查看詳情
                                                </Button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default LecturerDetail;
