import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="h-14 bg-white border-b border-slate-200 px-6 flex items-center gap-6">
                <span className="text-sm font-semibold text-slate-900">Admin</span>
                <Link href="/admin" className="text-sm text-slate-600 hover:text-rose-500 transition-colors">
                    Dashboard
                </Link>
                <Link href="/admin/users" className="text-sm text-slate-600 hover:text-rose-500 transition-colors">
                    Users
                </Link>
                <Link href="/admin/chats" className="text-sm text-slate-600 hover:text-rose-500 transition-colors">
                    Chats
                </Link>
                <Link href="/chat" className="ml-auto text-sm text-slate-500 hover:text-slate-700 transition-colors">
                    ← Back to app
                </Link>
            </nav>
            <main className="p-6">{children}</main>
        </div>
    );
}
