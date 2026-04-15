'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getChatById } from '@/lib/repositories/chat.repository';
import MessageBubble from '@/components/chat/MessageBubble';
import type { Chat } from '@/types/chat.types';

export default function AdminUserChatDetailPage() {
    const params = useParams();
    const userId = Number(params.id);
    const chatId = Number(params.chatId);

    const [chat, setChat] = useState<Chat | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!chatId) return;
        getChatById(chatId)
            .then(setChat)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [chatId]);

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <Link
                    href={`/admin/users/${userId}/chats`}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors"
                    title="Back to chats"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
                <h1 className="text-xl font-semibold text-slate-900">
                    {chat?.title ?? (loading ? 'Loading...' : `Chat ${chatId}`)}
                </h1>
            </div>

            {loading ? (
                <p className="text-center text-slate-400 py-12">Loading...</p>
            ) : error ? (
                <p className="text-center text-red-500 py-12">{error}</p>
            ) : !chat?.messages?.length ? (
                <p className="text-center text-slate-400 py-12">No messages in this chat.</p>
            ) : (
                <div className="flex flex-col max-w-3xl mx-auto">
                    {chat.messages.map((message) => {
                        const isUser = message.is_belonging_to_user ?? message.isUser ?? false;
                        return (
                            <MessageBubble key={message.id} message={message} isUser={isUser} />
                        );
                    })}
                </div>
            )}
        </div>
    );
}
