import Link from 'next/link';
import type { Chat } from '@/types/chat.types';

interface ChatHistoryTableProps {
    chats: Chat[];
    onDelete: (id: number) => void;
}

export default function ChatHistoryTable({ chats, onDelete }: ChatHistoryTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                        <th className="px-4 py-3 font-medium text-slate-600">ID</th>
                        <th className="px-4 py-3 font-medium text-slate-600">Title</th>
                        <th className="px-4 py-3 font-medium text-slate-600">User ID</th>
                        <th className="px-4 py-3 font-medium text-slate-600">Created</th>
                        <th className="px-4 py-3 font-medium text-slate-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {chats.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                                No chats found.
                            </td>
                        </tr>
                    ) : (
                        chats.map((chat) => (
                            <tr key={chat.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3 text-slate-500">{chat.id}</td>
                                <td className="px-4 py-3 text-slate-900">{chat.title ?? `Chat ${chat.id}`}</td>
                                <td className="px-4 py-3 text-slate-700">{chat.userId}</td>
                                <td className="px-4 py-3 text-slate-500">
                                    {new Date(chat.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-4 py-3 flex items-center gap-1">
                                    <Link
                                        href={`/admin/chats/${chat.id}`}
                                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                        title="View conversation"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </Link>
                                    <button
                                        onClick={() => onDelete(chat.id)}
                                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                        title="Delete chat"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
