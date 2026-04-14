import { fetchWithAuth } from '@/lib/api';
import type { LoginRequest, LoginResponse, RegisterRequest } from '@/types/api.types';
import type { User } from '@/types/user.types';

export async function login(data: LoginRequest): Promise<LoginResponse> {
    return fetchWithAuth<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function register(data: RegisterRequest): Promise<User> {
    return fetchWithAuth<User>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}
