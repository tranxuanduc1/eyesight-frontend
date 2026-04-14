import * as userRepository from '@/lib/repositories/user.repository';
import type { User } from '@/types/user.types';

export async function getCurrentUser(): Promise<User> {
    return userRepository.getCurrentUser();
}

export async function getUserById(id: number): Promise<User> {
    return userRepository.getUserById(id);
}
