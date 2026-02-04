import React, { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import LecturerDashboard from './Lecturer/Dashboard';
import MemberDashboard from './MemberDashboard';

const Dashboard = () => {
    const [, setLocation] = useLocation();
    const [role, setRole] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check authentication and role
        const userRole = localStorage.getItem('soul_user_role');

        if (!userRole) {
            // Not logged in, redirect to login
            setLocation('/login');
        } else {
            setRole(userRole);
        }
        setIsLoading(false);
    }, [setLocation]);

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
        </div>;
    }

    if (!role) return null; // Will redirect

    return (
        <>
            {role === 'lecturer' ? <LecturerDashboard /> : <MemberDashboard />}
        </>
    );
};

export default Dashboard;
