import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, BookOpen, Users, Settings, LogOut, Bell, Search, Menu, Crown } from 'lucide-react';
import { CURRENT_LECTURER, MOCK_REVENUE } from '@/lib/lecturerData';
import RevenueChart from '@/components/lecturer/RevenueChart';
import CourseManager from '@/components/lecturer/CourseManager';
import StudentList from '@/components/lecturer/StudentList';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';

const LecturerDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [location, setLocation] = useLocation();

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'courses', label: 'My Courses', icon: BookOpen },
        { id: 'students', label: 'Students', icon: Users },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-6">
                        {/* Welcome Banner */}
                        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                            <div className="relative z-10">
                                <h2 className="text-3xl font-serif font-bold mb-2">Welcome back, {CURRENT_LECTURER.name.split(' ')[0]}</h2>
                                <p className="text-slate-400 max-w-lg">
                                    Your wisdom is impacting <span className="text-amber-400 font-bold">{CURRENT_LECTURER.totalStudents}</span> students around the world.
                                    Keep shining your light.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Revenue Chart - Spans 2 cols */}
                            <div className="lg:col-span-2">
                                <RevenueChart stats={MOCK_REVENUE} />
                            </div>

                            {/* Quick Stats / Notifications */}
                            <div className="space-y-6">
                                <div className="bg-amber-500 rounded-2xl p-6 text-white shadow-lg shadow-amber-200">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 bg-white/20 rounded-lg">
                                            <Crown className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-wider opacity-80">Rating</div>
                                            <div className="text-2xl font-bold">{CURRENT_LECTURER.rating} / 5.0</div>
                                        </div>
                                    </div>
                                    <div className="text-sm bg-white/10 p-3 rounded-lg border border-white/10">
                                        "The Soul Blueprint course changed my life! Thank you, Yingtong!"
                                        <div className="mt-2 text-xs opacity-70">- Alice Chen, 2 hours ago</div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                        <Bell className="w-4 h-4 text-amber-500" /> Recent Activity
                                    </h3>
                                    <div className="space-y-4">
                                        {MOCK_REVENUE.transactions.slice(0, 3).map(tx => (
                                            <div key={tx.id} className="flex items-center gap-3 text-sm">
                                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                                <div className="flex-1">
                                                    <span className="font-bold text-slate-700">New enrollment</span>
                                                    <div className="text-stone-500 text-xs">{tx.studentName} joined {tx.courseName}</div>
                                                </div>
                                                <div className="font-mono text-stone-400 text-xs">2m</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'courses':
                return <CourseManager />;
            case 'students':
                return <StudentList />;
            case 'settings':
                return (
                    <div className="bg-white p-12 rounded-2xl text-center border border-stone-200">
                        <Settings className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-700">Settings Coming Soon</h3>
                        <p className="text-stone-500">Profile management and payout configurations are under development.</p>
                    </div>
                );
            default:
                return <div>Select a tab</div>;
        }
    };

    return (
        <div className="flex h-screen bg-[#F8F9FA] font-sans selection:bg-amber-100 selection:text-amber-900">
            {/* Sidebar */}
            <motion.div
                animate={{ width: isSidebarOpen ? 280 : 80 }}
                className="bg-[#1A1A1A] text-stone-400 flex flex-col items-center py-6 shadow-2xl z-20 transition-all overflow-hidden"
            >
                {/* Logo Area */}
                <div className="w-full px-6 mb-10 flex items-center gap-3 overflow-hidden whitespace-nowrap">
                    <div className="w-8 h-8 bg-gradient-to-tr from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shrink-0">
                        <span className="font-serif font-bold text-white">S</span>
                    </div>
                    {isSidebarOpen && (
                        <span className="font-serif font-bold text-white text-lg tracking-wide">
                            Soul Creator
                        </span>
                    )}
                </div>

                {/* Nav Items */}
                <nav className="flex-1 w-full px-4 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                    isActive ? "bg-white/10 text-white shadow-inner" : "hover:bg-white/5 hover:text-white"
                                )}
                                title={!isSidebarOpen ? item.label : undefined}
                            >
                                <item.icon className={cn(
                                    "w-5 h-5 shrink-0 transition-colors",
                                    isActive ? "text-amber-400" : "text-stone-500 group-hover:text-stone-300"
                                )} />
                                {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
                                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-amber-500 rounded-r-full" />}
                            </button>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="w-full px-4 mt-auto">
                    <button
                        onClick={() => setLocation('/')}
                        className="w-full flex items-center gap-4 px-4 py-3 text-stone-500 hover:text-red-400 transition-colors"
                        title="Back to Site"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        {isSidebarOpen && <span className="font-medium text-sm">Exit Studio</span>}
                    </button>
                </div>
            </motion.div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Topbar */}
                <header className="h-20 bg-white border-b border-stone-200 px-8 flex items-center justify-between z-10">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-stone-50 rounded-lg text-stone-500">
                            <Menu className="w-5 h-5" />
                        </button>
                        <h1 className="font-serif font-bold text-xl text-slate-800">
                            {menuItems.find(m => m.id === activeTab)?.label}
                        </h1>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Search Mock */}
                        <div className="hidden md:flex items-center gap-2 bg-stone-50 px-4 py-2 rounded-full border border-stone-100 focus-within:border-amber-200 focus-within:ring-2 focus-within:ring-amber-50 transition-all">
                            <Search className="w-4 h-4 text-stone-400" />
                            <input type="text" placeholder="Search..." className="bg-transparent text-sm focus:outline-none w-48" />
                        </div>

                        {/* Notification Mock */}
                        <button className="relative p-2 text-stone-400 hover:text-slate-600 transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        {/* Profile Dropdown Mock */}
                        <div className="flex items-center gap-3 pl-6 border-l border-stone-100">
                            <div className="text-right hidden md:block">
                                <div className="font-bold text-sm text-slate-800">{CURRENT_LECTURER.name}</div>
                                <div className="text-xs text-stone-500">{CURRENT_LECTURER.title}</div>
                            </div>
                            <Avatar className="w-10 h-10 ring-2 ring-white shadow-sm cursor-pointer hover:ring-amber-200 transition-all">
                                <AvatarImage src={CURRENT_LECTURER.avatar} />
                                <AvatarFallback className="bg-slate-900 text-white">YD</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                {/* Dashboard Canvas */}
                <main className="flex-1 overflow-y-auto p-8 bg-stone-50/50">
                    <div className="max-w-7xl mx-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default LecturerDashboard;
