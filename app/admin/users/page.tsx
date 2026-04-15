'use client';

import { useEffect, useState } from 'react';
import UserTable from '@/components/admin/UserTable';
import Modal from '@/components/ui/Modal';
import { getAllUsers, deleteUser } from '@/lib/repositories/user.repository';
import type { User } from '@/types/user.types';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; userId: number | null }>({
        open: false,
        userId: null,
    });

    useEffect(() => {
        getAllUsers()
            .then(setUsers)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function handleDelete(id: number) {
        setConfirmDelete({ open: true, userId: id });
    }

    function closeModal() {
        setConfirmDelete({ open: false, userId: null });
    }

    async function confirmAndDelete() {
        if (confirmDelete.userId === null) return;
        try {
            await deleteUser(confirmDelete.userId);
            setUsers((prev) => prev.filter((u) => u.id !== confirmDelete.userId));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete user');
        } finally {
            closeModal();
        }
    }

    return (
        <div>
            <h1 className="text-xl font-semibold text-slate-900 mb-6">Users</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {loading ? (
                    <p className="px-4 py-8 text-center text-slate-400">Loading...</p>
                ) : error ? (
                    <p className="px-4 py-8 text-center text-red-500">{error}</p>
                ) : (
                    <UserTable users={users} onDelete={handleDelete} />
                )}
            </div>

            <Modal open={confirmDelete.open} onClose={closeModal} title="Delete User">
                <p className="text-slate-600 mb-4">
                    Are you sure you want to delete this user? This action cannot be undone.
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
