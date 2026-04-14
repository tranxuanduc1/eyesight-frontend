'use client';

import ChatHistoryTable from '@/components/admin/ChatHistoryTable';

// TODO: fetch real chat list from chat.service.ts / admin API endpoint
export default function AdminChatsPage() {
    return (
        <div>
            <h1 className="text-xl font-semibold text-slate-900 mb-6">Chat History</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <ChatHistoryTable chats={[]} />
            </div>
        </div>
    );
}
