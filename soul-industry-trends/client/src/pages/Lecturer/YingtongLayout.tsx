import React from 'react';
import Layout from '@/components/Layout';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';

interface YingtongLayoutProps {
    children: React.ReactNode;
}

const YingtongLayout: React.FC<YingtongLayoutProps> = ({ children }) => {
    const [location] = useLocation();

    const navItems = [
        { label: '首頁', path: '/lecturers/yingtong' },
        { label: '關於映彤', path: '/lecturers/yingtong/about' },
        { label: '作品起源', path: '/lecturers/yingtong/origins' },
        { label: '26個故事', path: '/lecturers/yingtong/stories' },
    ];

    return (
        <Layout>
            <div className="bg-[#FFF9F5] min-h-screen font-sans text-[#590D22]">
                {/* Sub-Navigation Bar */}
                <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-b border-[#EEDCC0] shadow-sm">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-center md:justify-start overflow-x-auto no-scrollbar py-4 md:py-0">
                            <div className="flex space-x-1 md:space-x-8">
                                {navItems.map((item) => {
                                    const isActive = location === item.path || (item.path !== '/lecturers/yingtong' && location.startsWith(item.path));
                                    return (
                                        <Link key={item.path} href={item.path}>
                                            <a className={cn(
                                                "px-4 py-3 text-sm md:text-base font-serif font-bold transition-colors whitespace-nowrap border-b-2",
                                                isActive
                                                    ? "text-[#590D22] border-[#590D22]"
                                                    : "text-[#590D22]/60 border-transparent hover:text-[#590D22] hover:border-[#590D22]/30"
                                            )}>
                                                {item.label}
                                            </a>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div>
                    {children}
                </div>
            </div>
        </Layout>
    );
};

export default YingtongLayout;
