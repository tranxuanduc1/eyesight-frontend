import { fetchWithAuth } from '@/lib/api';
import type { Message } from '@/types/chat.types';
import type { CreateMessageRequest } from '@/types/api.types';

export async function getMessagesByChatId(chatId: number): Promise<Message[]> {
    return fetchWithAuth<Message[]>(`/chats/${chatId}/messages`);
}

export async function addMessageToChat(
    chatId: number,
    data: CreateMessageRequest
): Promise<Message> {
    return fetchWithAuth<Message>(`/chats/${chatId}/messages`, {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function getMessageById(id: number): Promise<Message> {
    return fetchWithAuth<Message>(`/messages/${id}`);
}

export async function deleteMessage(id: number): Promise<Message> {
    return fetchWithAuth<Message>(`/messages/${id}`, {
        method: 'DELETE',
    });
}
