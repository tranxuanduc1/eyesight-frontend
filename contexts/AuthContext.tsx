'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, setToken, removeToken, getUser, setUser as setStoredUser, setRoleCookie } from '@/lib/auth';
import { login as apiLogin, register as apiRegister, getCurrentUser } from '@/lib/services/auth.service';
import type { User } from '@/types/user.types';
import type { LoginRequest, RegisterRequest } from '@/types/api.types';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (data: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Check for existing token on mount
    useEffect(() => {
        const initAuth = async () => {
            const token = getToken();
            if (token) {
                try {
                    const userData = await getCurrentUser();
                    setUser(userData);
                    setStoredUser({ id: userData.id, email: userData.email, name: userData.name, role: userData.role });
                    setRoleCookie(userData.role ?? 'USER');
                } catch {
                    // Token is invalid, clear it
                    removeToken();
                }
            }
            setIsLoading(false);
        };

        initAuth();
    }, []);

    const login = useCallback(async (data: LoginRequest) => {
        const response = await apiLogin(data);
        setToken(response.access_token);

        // Fetch user data after login
        const userData = await getCurrentUser();
        setUser(userData);
        setStoredUser({ id: userData.id, email: userData.email, name: userData.name, role: userData.role });
        setRoleCookie(userData.role ?? 'USER');

        router.push('/chat');
    }, [router]);

    const register = useCallback(async (data: RegisterRequest) => {
        await apiRegister(data);

        // Auto-login after registration
        const loginResponse = await apiLogin({ email: data.email, password: data.password });
        setToken(loginResponse.access_token);

        const userData = await getCurrentUser();
        setUser(userData);
        setStoredUser({ id: userData.id, email: userData.email, name: userData.name, role: userData.role });
        setRoleCookie(userData.role ?? 'USER');

        router.push('/chat');
    }, [router]);

    const logout = useCallback(() => {
        removeToken();
        setUser(null);
        router.push('/login');
    }, [router]);

    const refreshUser = useCallback(async () => {
        const userData = await getCurrentUser();
        setUser(userData);
        setStoredUser({ id: userData.id, email: userData.email, name: userData.name, role: userData.role });
        setRoleCookie(userData.role ?? 'USER');
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated: !!user,
                login,
                register,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
