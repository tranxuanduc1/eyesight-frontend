import type { Chat } from '@/types/chat.types';

interface ChatHistoryTableProps {
    chats: Chat[];
}

export default function ChatHistoryTable({ chats }: ChatHistoryTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                        <th className="px-4 py-3 font-medium text-slate-600">ID</th>
                        <th className="px-4 py-3 font-medium text-slate-600">Title</th>
                        <th className="px-4 py-3 font-medium text-slate-600">User ID</th>
                        <th className="px-4 py-3 font-medium text-slate-600">Created</th>
                    </tr>
                </thead>
                <tbody>
                    {chats.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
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
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
