'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PencilIcon, CheckIcon, XMarkIcon, Bars3Icon } from '@heroicons/react/24/outline';

interface HeaderProps {
    title?: string;
    onUpdateTitle?: (title: string) => void;
    userName?: string;
    onToggleSidebar?: () => void;
}

export default function Header({
    title,
    onUpdateTitle,
    userName,
    onToggleSidebar,
}: HeaderProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(title || '');

    const handleSave = () => {
        if (editTitle.trim() && onUpdateTitle) {
            onUpdateTitle(editTitle.trim());
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(title || '');
        setIsEditing(false);
    };

    return (
        <header className="h-14 border-b border-slate-200 bg-white px-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
                {/* Mobile sidebar toggle */}
                {onToggleSidebar && (
                    <button
                        onClick={onToggleSidebar}
                        className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors md:hidden"
                    >
                        <Bars3Icon className="w-5 h-5" />
                    </button>
                )}

                <div className="flex items-center gap-2.5">
                    <Image
                        src="/logo_eyesight.png"
                        alt="Eyesight"
                        width={32}
                        height={32}
                        className="rounded-lg flex-shrink-0"
                    />

                    {title ? (
                        isEditing ? (
                            <div className="flex items-center gap-1.5">
                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="px-2 py-1 text-sm font-semibold bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
                                    autoFocus
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSave();
                                        if (e.key === 'Escape') handleCancel();
                                    }}
                                />
                                <button onClick={handleSave} className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors">
                                    <CheckIcon className="w-4 h-4" />
                                </button>
                                <button onClick={handleCancel} className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors">
                                    <XMarkIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1.5">
                                <h1 className="text-base font-semibold text-slate-900">{title}</h1>
                                {onUpdateTitle && (
                                    <button
                                        onClick={() => { setEditTitle(title); setIsEditing(true); }}
                                        className="p-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded transition-colors"
                                    >
                                        <PencilIcon className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        )
                    ) : (
                        <h1 className="text-base font-semibold text-slate-900">Eyesight</h1>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2">
                {userName && (
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-rose-100 flex items-center justify-center">
                            <span className="text-xs font-semibold text-rose-600">
                                {userName.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <span className="text-sm text-slate-600 hidden sm:block">{userName}</span>
                    </div>
                )}
            </div>
        </header>
    );
}
