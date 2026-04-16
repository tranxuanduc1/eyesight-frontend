import { fetchWithAuth } from '@/lib/api';
import type { User } from '@/types/user.types';

export async function getCurrentUser(): Promise<User> {
    return fetchWithAuth<User>('/users/me');
}

export async function getUserById(id: number): Promise<User> {
    return fetchWithAuth<User>(`/users/${id}`);
}

export async function getAllUsers(): Promise<User[]> {
    return fetchWithAuth<User[]>('/users/');
}

export async function updateUser(
    id: number,
    data: { name?: string; email?: string; role?: string; password?: string }
): Promise<User> {
    return fetchWithAuth<User>(`/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
    });
}

export async function deleteUser(id: number): Promise<void> {
    return fetchWithAuth<void>(`/users/${id}/`, {
        method: 'DELETE',
    });
}
