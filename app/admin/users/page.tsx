'use client';

import UserTable from '@/components/admin/UserTable';

// TODO: fetch real user list from user.service.ts / admin API endpoint
export default function AdminUsersPage() {
    return (
        <div>
            <h1 className="text-xl font-semibold text-slate-900 mb-6">Users</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <UserTable users={[]} />
            </div>
        </div>
    );
}
