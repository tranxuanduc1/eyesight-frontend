'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { updateUser } from '@/lib/repositories/user.repository';

export default function ProfilePage() {
    const { user, isLoading, isAuthenticated, refreshUser } = useAuth();
    const router = useRouter();

    // Account info form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [infoLoading, setInfoLoading] = useState(false);
    const [infoError, setInfoError] = useState<string | null>(null);
    const [infoSuccess, setInfoSuccess] = useState(false);

    // Password form
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [pwLoading, setPwLoading] = useState(false);
    const [pwError, setPwError] = useState<string | null>(null);
    const [pwSuccess, setPwSuccess] = useState(false);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    useEffect(() => {
        if (user) {
            setName(user.name ?? '');
            setEmail(user.email);
        }
    }, [user]);

    async function handleSaveInfo(e: React.FormEvent) {
        e.preventDefault();
        if (!user) return;
        setInfoLoading(true);
        setInfoError(null);
        setInfoSuccess(false);
        try {
            await updateUser(user.id, { name, email });
            await refreshUser();
            setInfoSuccess(true);
        } catch (err) {
            setInfoError(err instanceof Error ? err.message : 'Failed to update profile');
        } finally {
            setInfoLoading(false);
        }
    }

    async function handleChangePassword(e: React.FormEvent) {
        e.preventDefault();
        setPwError(null);
        setPwSuccess(false);

        if (newPassword.length < 6) {
            setPwError('Password must be at least 6 characters');
            return;
        }
        if (newPassword !== confirmPassword) {
            setPwError('Passwords do not match');
            return;
        }
        if (!user) return;

        setPwLoading(true);
        try {
            await updateUser(user.id, { password: newPassword });
            setPwSuccess(true);
            setNewPassword('');
            setConfirmPassword('');
        } catch (err) {
            setPwError(err instanceof Error ? err.message : 'Failed to change password');
        } finally {
            setPwLoading(false);
        }
    }

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center text-slate-400 text-sm">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-10 px-4">
            <div className="max-w-lg mx-auto">
                <h1 className="text-xl font-semibold text-slate-900 mb-8">Profile</h1>

                {/* Account Info */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
                    <h2 className="text-sm font-semibold text-slate-700 mb-4">Account Info</h2>
                    <form onSubmit={handleSaveInfo} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => { setName(e.target.value); setInfoSuccess(false); }}
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                                placeholder="Your name"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setInfoSuccess(false); }}
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                                placeholder="your@email.com"
                            />
                        </div>

                        {infoError && <p className="text-xs text-red-500">{infoError}</p>}
                        {infoSuccess && <p className="text-xs text-emerald-600">Profile updated successfully.</p>}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={infoLoading}
                                className="px-4 py-2 text-sm bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors disabled:opacity-50"
                            >
                                {infoLoading ? 'Saving...' : 'Save changes'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Change Password */}
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                    <h2 className="text-sm font-semibold text-slate-700 mb-4">Change Password</h2>
                    <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">New password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => { setNewPassword(e.target.value); setPwSuccess(false); }}
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                                placeholder="At least 6 characters"
                                autoComplete="new-password"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Confirm password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => { setConfirmPassword(e.target.value); setPwSuccess(false); }}
                                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                                placeholder="Repeat new password"
                                autoComplete="new-password"
                            />
                        </div>

                        {pwError && <p className="text-xs text-red-500">{pwError}</p>}
                        {pwSuccess && <p className="text-xs text-emerald-600">Password changed successfully.</p>}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={pwLoading}
                                className="px-4 py-2 text-sm bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors disabled:opacity-50"
                            >
                                {pwLoading ? 'Changing...' : 'Change password'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
