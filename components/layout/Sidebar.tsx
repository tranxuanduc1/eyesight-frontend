'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
    PencilSquareIcon,
    TrashIcon,
    PencilIcon,
    CheckIcon,
    XMarkIcon,
    ArrowRightOnRectangleIcon,
    UserCircleIcon,
} from '@heroicons/react/24/outline';
import type { Chat } from '@/types/chat.types';

interface SidebarProps {
    chats: Chat[];
    selectedChatId: number | null;
    onSelectChat: (chatId: number) => void;
    onNewChat: () => void;
    onDeleteChat: (chatId: number) => void;
    onUpdateChat: (chatId: number, title: string) => void;
    onLogout: () => void;
    isOpen: boolean;
    onToggle: () => void;
}

function groupChatsByDate(chats: Chat[]) {
    const now = new Date();
    const groups: { label: string; chats: Chat[] }[] = [
        { label: 'Today', chats: [] },
        { label: 'Yesterday', chats: [] },
        { label: 'Previous 7 Days', chats: [] },
        { label: 'Older', chats: [] },
    ];

    chats.forEach((chat) => {
        const diffMs = now.getTime() - new Date(chat.createdAt).getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        if (diffDays === 0) groups[0].chats.push(chat);
        else if (diffDays === 1) groups[1].chats.push(chat);
        else if (diffDays < 7) groups[2].chats.push(chat);
        else groups[3].chats.push(chat);
    });

    return groups.filter((g) => g.chats.length > 0);
}

export default function Sidebar({
    chats,
    selectedChatId,
    onSelectChat,
    onNewChat,
    onDeleteChat,
    onUpdateChat,
    onLogout,
    isOpen,
    onToggle,
}: SidebarProps) {
    const [editingChatId, setEditingChatId] = useState<number | null>(null);
    const [editTitle, setEditTitle] = useState('');

    const handleStartEdit = (chat: Chat) => {
        setEditingChatId(chat.id);
        setEditTitle(chat.title || `Chat ${chat.id}`);
    };

    const handleSaveEdit = (chatId: number) => {
        if (editTitle.trim()) {
            onUpdateChat(chatId, editTitle.trim());
        }
        setEditingChatId(null);
        setEditTitle('');
    };

    const handleCancelEdit = () => {
        setEditingChatId(null);
        setEditTitle('');
    };

    const grouped = groupChatsByDate(chats);

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-20 md:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed md:relative z-30 h-full
                    w-64 bg-zinc-900 text-zinc-100
                    flex flex-col flex-shrink-0
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}
            >
                {/* Top: logo + new chat */}
                <div className="p-3 flex flex-col gap-1">
                    <div className="flex items-center gap-2 px-2 py-1.5 mb-1">
                        <Image
                            src="/logo_eyesight.png"
                            alt="Eyesight"
                            width={28}
                            height={28}
                            className="rounded-md flex-shrink-0"
                        />
                        <span className="text-sm font-semibold text-zinc-100">Eyesight</span>
                    </div>
                    <button
                        onClick={onNewChat}
                        className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 transition-colors text-sm w-full"
                    >
                        <PencilSquareIcon className="w-4 h-4 flex-shrink-0" />
                        New chat
                    </button>
                </div>

                {/* Chat list */}
                <div className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-hide">
                    {chats.length === 0 ? (
                        <p className="text-center text-zinc-500 text-xs py-8">
                            No chats yet.
                        </p>
                    ) : (
                        grouped.map((group) => (
                            <div key={group.label} className="mb-3">
                                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider px-2 py-1.5">
                                    {group.label}
                                </p>
                                <div className="space-y-0.5">
                                    {group.chats.map((chat) => (
                                        <div
                                            key={chat.id}
                                            className={`group relative rounded-lg transition-colors cursor-pointer ${
                                                selectedChatId === chat.id
                                                    ? 'bg-zinc-700 text-zinc-100'
                                                    : 'text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100'
                                            }`}
                                        >
                                            {editingChatId === chat.id ? (
                                                <div className="px-2 py-1.5 flex items-center gap-1.5">
                                                    <input
                                                        type="text"
                                                        value={editTitle}
                                                        onChange={(e) => setEditTitle(e.target.value)}
                                                        className="flex-1 px-2 py-0.5 text-xs rounded bg-zinc-800 border border-zinc-600 text-zinc-100 focus:outline-none focus:border-zinc-400"
                                                        autoFocus
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') handleSaveEdit(chat.id);
                                                            if (e.key === 'Escape') handleCancelEdit();
                                                        }}
                                                    />
                                                    <button
                                                        onClick={() => handleSaveEdit(chat.id)}
                                                        className="p-0.5 text-emerald-400 hover:text-emerald-300"
                                                    >
                                                        <CheckIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={handleCancelEdit}
                                                        className="p-0.5 text-zinc-500 hover:text-zinc-300"
                                                    >
                                                        <XMarkIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div
                                                    onClick={() => onSelectChat(chat.id)}
                                                    className="px-2 py-2 flex items-center justify-between"
                                                >
                                                    <span className="text-sm truncate flex-1 min-w-0">
                                                        {chat.title || `Chat ${chat.id}`}
                                                    </span>
                                                    <div className="hidden group-hover:flex items-center gap-0.5 flex-shrink-0 ml-1">
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); handleStartEdit(chat); }}
                                                            className="p-1 rounded text-zinc-500 hover:text-zinc-200 hover:bg-zinc-700 transition-colors"
                                                        >
                                                            <PencilIcon className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); onDeleteChat(chat.id); }}
                                                            className="p-1 rounded text-zinc-500 hover:text-red-400 hover:bg-zinc-700 transition-colors"
                                                        >
                                                            <TrashIcon className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="p-2 border-t border-zinc-800 flex flex-col gap-0.5">
                    <Link
                        href="/profile"
                        className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors text-sm"
                    >
                        <UserCircleIcon className="w-4 h-4 flex-shrink-0" />
                        Profile
                    </Link>
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors text-sm"
                    >
                        <ArrowRightOnRectangleIcon className="w-4 h-4 flex-shrink-0" />
                        Sign out
                    </button>
                </div>
            </aside>
        </>
    );
}
