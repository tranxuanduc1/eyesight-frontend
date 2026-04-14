import { fetchWithAuth } from '@/lib/api';
import type { Chat } from '@/types/chat.types';
import type { CreateChatRequest, UpdateChatRequest } from '@/types/api.types';

export async function getChats(): Promise<Chat[]> {
    return fetchWithAuth<Chat[]>('/chats');
}

export async function getChatsByUserId(userId: number): Promise<Chat[]> {
    return fetchWithAuth<Chat[]>(`/chats/user/${userId}`);
}

export async function getChatById(id: number): Promise<Chat> {
    return fetchWithAuth<Chat>(`/chats/${id}`);
}

export async function createChat(data: CreateChatRequest): Promise<Chat> {
    return fetchWithAuth<Chat>('/chats/', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function updateChat(id: number, data: UpdateChatRequest): Promise<Chat> {
    return fetchWithAuth<Chat>(`/chats/${id}/`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function deleteChat(id: number): Promise<Chat> {
    return fetchWithAuth<Chat>(`/chats/${id}/`, {
        method: 'DELETE',
    });
}
