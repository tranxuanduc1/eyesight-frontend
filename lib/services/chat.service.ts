import * as chatRepository from '@/lib/repositories/chat.repository';
import type { Chat } from '@/types/chat.types';
import type { CreateChatRequest, UpdateChatRequest } from '@/types/api.types';

export async function getChats(): Promise<Chat[]> {
    return chatRepository.getChats();
}

export async function getChatsByUserId(userId: number): Promise<Chat[]> {
    return chatRepository.getChatsByUserId(userId);
}

export async function getChatById(id: number): Promise<Chat> {
    return chatRepository.getChatById(id);
}

export async function createChat(data: CreateChatRequest): Promise<Chat> {
    return chatRepository.createChat(data);
}

export async function updateChat(id: number, data: UpdateChatRequest): Promise<Chat> {
    return chatRepository.updateChat(id, data);
}

export async function deleteChat(id: number): Promise<Chat> {
    return chatRepository.deleteChat(id);
}
