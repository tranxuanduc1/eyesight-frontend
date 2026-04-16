import Link from 'next/link';
import AnalyticsSection from '@/components/admin/AnalyticsSection';

export default function AdminDashboard() {
    return (
        <div className="max-w-4xl">
            <h1 className="text-xl font-semibold text-slate-900 mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-2 gap-4">
                <Link
                    href="/admin/users"
                    className="p-5 bg-white rounded-xl border border-slate-200 hover:border-rose-300 hover:shadow-sm transition-all"
                >
                    <p className="text-base font-medium text-slate-900">Users</p>
                    <p className="text-sm text-slate-500 mt-1">Manage user accounts and roles</p>
                </Link>
                <Link
                    href="/admin/chats"
                    className="p-5 bg-white rounded-xl border border-slate-200 hover:border-rose-300 hover:shadow-sm transition-all"
                >
                    <p className="text-base font-medium text-slate-900">Chat History</p>
                    <p className="text-sm text-slate-500 mt-1">View all user conversations</p>
                </Link>
            </div>
            <AnalyticsSection />
        </div>
    );
}
