'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getUserById } from '@/lib/repositories/user.repository';
import { getChatsByUserId } from '@/lib/repositories/chat.repository';
import type { User } from '@/types/user.types';
import type { Chat } from '@/types/chat.types';

export default function AdminUserChatsPage() {
    const params = useParams();
    const userId = Number(params.id);

    const [user, setUser] = useState<User | null>(null);
    const [chats, setChats] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!userId) return;
        Promise.all([getUserById(userId), getChatsByUserId(userId)])
            .then(([u, c]) => {
                setUser(u);
                setChats(c);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [userId]);

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <Link
                    href="/admin/users"
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    title="Back to users"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
                <h1 className="text-xl font-semibold text-slate-900">
                    {user ? `Chats — ${user.name ?? user.email}` : (loading ? 'Loading...' : `User ${userId} chats`)}
                </h1>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <p className="px-4 py-8 text-center text-slate-400">Loading...</p>
                ) : error ? (
                    <p className="px-4 py-8 text-center text-red-500">{error}</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 bg-slate-50">
                                    <th className="px-4 py-3 font-medium text-slate-600">ID</th>
                                    <th className="px-4 py-3 font-medium text-slate-600">Title</th>
                                    <th className="px-4 py-3 font-medium text-slate-600">Created</th>
                                    <th className="px-4 py-3 font-medium text-slate-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {chats.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                                            No chats found for this user.
                                        </td>
                                    </tr>
                                ) : (
                                    chats.map((chat) => (
                                        <tr key={chat.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                            <td className="px-4 py-3 text-slate-500">{chat.id}</td>
                                            <td className="px-4 py-3 text-slate-900">{chat.title ?? '—'}</td>
                                            <td className="px-4 py-3 text-slate-500">
                                                {new Date(chat.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 py-3">
                                                <Link
                                                    href={`/admin/users/${userId}/chats/${chat.id}`}
                                                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors inline-flex"
                                                    title="View messages"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
