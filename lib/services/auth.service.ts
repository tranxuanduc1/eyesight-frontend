import * as authRepository from '@/lib/repositories/auth.repository';
import * as userRepository from '@/lib/repositories/user.repository';
import type { LoginRequest, LoginResponse, RegisterRequest } from '@/types/api.types';
import type { User } from '@/types/user.types';

export async function login(data: LoginRequest): Promise<LoginResponse> {
    return authRepository.login(data);
}

export async function register(data: RegisterRequest): Promise<User> {
    return authRepository.register(data);
}

export async function getCurrentUser(): Promise<User> {
    return userRepository.getCurrentUser();
}
