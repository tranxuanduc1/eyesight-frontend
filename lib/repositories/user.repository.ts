import { fetchWithAuth } from '@/lib/api';
import type { User } from '@/types/user.types';

export async function getCurrentUser(): Promise<User> {
    return fetchWithAuth<User>('/users/me');
}

export async function getUserById(id: number): Promise<User> {
    return fetchWithAuth<User>(`/users/${id}`);
}
