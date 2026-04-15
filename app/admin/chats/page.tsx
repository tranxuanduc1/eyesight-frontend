'use client';

import { useEffect, useState } from 'react';
import ChatHistoryTable from '@/components/admin/ChatHistoryTable';
import Modal from '@/components/ui/Modal';
import { getAllUsers } from '@/lib/repositories/user.repository';
import { deleteChat } from '@/lib/repositories/chat.repository';
import type { Chat } from '@/types/chat.types';

export default function AdminChatsPage() {
    const [chats, setChats] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; chatId: number | null }>({
        open: false,
        chatId: null,
    });

    useEffect(() => {
        getAllUsers()
            .then((users) => {
                const allChats = users.flatMap((user) =>
                    (user.chats ?? []).map((chat) => ({ ...chat, user }))
                );
                setChats(allChats);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function handleDelete(id: number) {
        setConfirmDelete({ open: true, chatId: id });
    }

    function closeModal() {
        setConfirmDelete({ open: false, chatId: null });
    }

    async function confirmAndDelete() {
        if (confirmDelete.chatId === null) return;
        try {
            await deleteChat(confirmDelete.chatId);
            setChats((prev) => prev.filter((c) => c.id !== confirmDelete.chatId));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete chat');
        } finally {
            closeModal();
        }
    }

    return (
        <div>
            <h1 className="text-xl font-semibold text-slate-900 mb-6">Chat History</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <p className="px-4 py-8 text-center text-slate-400">Loading...</p>
                ) : error ? (
                    <p className="px-4 py-8 text-center text-red-500">{error}</p>
                ) : (
                    <ChatHistoryTable chats={chats} onDelete={handleDelete} />
                )}
            </div>

            <Modal open={confirmDelete.open} onClose={closeModal} title="Delete Chat">
                <p className="text-slate-600 mb-4">
                    Are you sure you want to delete this chat? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        onClick={closeModal}
                        className="px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmAndDelete}
                        className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </Modal>
        </div>
    );
}
