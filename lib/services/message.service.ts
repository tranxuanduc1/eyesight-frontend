import * as messageRepository from '@/lib/repositories/message.repository';
import { getToken } from '@/lib/auth';
import { API_BASE_URL } from '@/lib/api';
import type { Message } from '@/types/chat.types';
import type { CreateMessageRequest, ChatbotMessageParams } from '@/types/api.types';
import type { ChatbotSSEEvent } from '@/types/sse.types';

export async function getMessagesByChatId(chatId: number): Promise<Message[]> {
    return messageRepository.getMessagesByChatId(chatId);
}

export async function addMessageToChat(
    chatId: number,
    data: CreateMessageRequest
): Promise<Message> {
    return messageRepository.addMessageToChat(chatId, data);
}

export async function getMessageById(id: number): Promise<Message> {
    return messageRepository.getMessageById(id);
}

export async function deleteMessage(id: number): Promise<Message> {
    return messageRepository.deleteMessage(id);
}

export async function streamChatbotMessage(
    params: ChatbotMessageParams,
    onEvent: (event: ChatbotSSEEvent) => void
): Promise<void> {
    const token = getToken();
    const formData = new FormData();
    formData.append('chat_id', String(params.chat_id));
    formData.append('prompt', params.prompt);
    if (params.age != null) formData.append('age', String(params.age));
    if (params.gender) formData.append('gender', params.gender);
    if (params.fundus_right) formData.append('fundus_right', params.fundus_right);
    if (params.fundus_left) formData.append('fundus_left', params.fundus_left);

    const headers: Record<string, string> = {};
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    // Do NOT set Content-Type — browser sets multipart/form-data boundary automatically

    const response = await fetch(`${API_BASE_URL}/chatbot/message`, {
        method: 'POST',
        headers,
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    if (!response.body) return;

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // SSE events are separated by \n\n
        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
            if (!chunk.trim()) continue;
            const dataLine = chunk.split('\n').find((l) => l.startsWith('data: '));
            if (!dataLine) continue;

            const jsonStr = dataLine.slice(6);
            if (jsonStr === '[DONE]') return;

            try {
                const event = JSON.parse(jsonStr) as ChatbotSSEEvent;
                onEvent(event);
                if (event.type === 'done') return;
            } catch {
                // Skip malformed SSE events
            }
        }
    }
}
