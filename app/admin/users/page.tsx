'use client';

import { useEffect, useState } from 'react';
import UserTable from '@/components/admin/UserTable';
import Modal from '@/components/ui/Modal';
import { getAllUsers, deleteUser, updateUser } from '@/lib/repositories/user.repository';
import type { User } from '@/types/user.types';
import { Role } from '@/types/user.types';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [confirmDelete, setConfirmDelete] = useState<{ open: boolean; userId: number | null }>({
        open: false,
        userId: null,
    });

    const [editUser, setEditUser] = useState<User | null>(null);
    const [editName, setEditName] = useState('');
    const [editEmail, setEditEmail] = useState('');
    const [editRole, setEditRole] = useState<string>('USER');
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState<string | null>(null);

    useEffect(() => {
        getAllUsers()
            .then(setUsers)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function handleDelete(id: number) {
        setConfirmDelete({ open: true, userId: id });
    }

    function closeDeleteModal() {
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
            closeDeleteModal();
        }
    }

    function handleEdit(user: User) {
        setEditUser(user);
        setEditName(user.name ?? '');
        setEditEmail(user.email);
        setEditRole(user.role ?? 'USER');
        setEditError(null);
    }

    function closeEditModal() {
        setEditUser(null);
        setEditError(null);
    }

    async function handleSaveEdit() {
        if (!editUser) return;
        setEditLoading(true);
        setEditError(null);
        try {
            const updated = await updateUser(editUser.id, {
                name: editName,
                email: editEmail,
                role: editRole,
            });
            setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
            closeEditModal();
        } catch (err) {
            setEditError(err instanceof Error ? err.message : 'Failed to update user');
        } finally {
            setEditLoading(false);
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
                    <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
                )}
            </div>

            {/* Delete confirmation modal */}
            <Modal open={confirmDelete.open} onClose={closeDeleteModal} title="Delete User">
                <p className="text-slate-600 mb-4">
                    Are you sure you want to delete this user? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        onClick={closeDeleteModal}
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

            {/* Edit user modal */}
            <Modal open={!!editUser} onClose={closeEditModal} title="Edit User">
                <div className="flex flex-col gap-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
                        <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                            placeholder="Display name"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
                        <input
                            type="email"
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                            placeholder="Email address"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Role</label>
                        <select
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent bg-white"
                        >
                            <option value={Role.USER}>USER</option>
                            <option value={Role.ADMIN}>ADMIN</option>
                        </select>
                    </div>

                    {editError && (
                        <p className="text-xs text-red-500">{editError}</p>
                    )}

                    <div className="flex justify-end gap-2 mt-1">
                        <button
                            onClick={closeEditModal}
                            className="px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSaveEdit}
                            disabled={editLoading}
                            className="px-4 py-2 text-sm bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors disabled:opacity-50"
                        >
                            {editLoading ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
