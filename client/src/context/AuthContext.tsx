
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useLocation } from "wouter";

interface User {
    id: number;
    email: string;
    name: string;
    role: string;
    avatar?: string;
    authProvider?: 'email' | 'google' | 'line';
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (token: string, userData: User) => void;
    logout: () => void;
    googleLogin: () => Promise<void>;
    lineLogin: () => Promise<void>;
    updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [, setLocation] = useLocation();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const res = await fetch("/api/auth/me", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.ok) {
                    const userData = await res.json();
                    setUser({
                        ...userData,
                        avatar: userData.name ? userData.name[0].toUpperCase() : 'U'
                    });
                } else {
                    localStorage.removeItem("token");
                    setUser(null);
                }
            } catch (err) {
                console.error("Auth check failed", err);
                localStorage.removeItem("token");
            }
        }
        setLoading(false);
    };

    const login = (token: string, userData: User) => {
        localStorage.setItem("token", token);
        setUser({
            ...userData,
            avatar: userData.name ? userData.name[0].toUpperCase() : 'U'
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
        setLocation("/admin/login");
    };

    const updateUser = (userData: Partial<User>) => {
        if (user) {
            setUser({ ...user, ...userData });
        }
    };

    // Mock Social Login
    const googleLogin = async () => {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                alert("即將前往 Google 登入 (模擬)");
                // In a real app, this would redirect to OAuth endpoint
                resolve();
            }, 500);
        });
    };

    const lineLogin = async () => {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                alert("即將前往 LINE 登入 (模擬)");
                resolve();
            }, 500);
        });
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, googleLogin, lineLogin, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
