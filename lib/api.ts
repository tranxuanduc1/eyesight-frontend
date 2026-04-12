import { getToken } from './auth';
import type {
    User,
    Chat,
    Message,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    CreateChatRequest,
    UpdateChatRequest,
    CreateMessageRequest,
    ChatbotMessageParams,
    ChatbotSSEEvent,
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

// Helper function for making authenticated requests
async function fetchWithAuth<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getToken();
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
    };

    if (token) {
        (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    // Handle empty responses
    const text = await response.text();
    return text ? JSON.parse(text) : (null as T);
}

// ============ AUTH API ============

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

// ============ USERS API ============

export async function getCurrentUser(): Promise<User> {
    return fetchWithAuth<User>('/users/me');
}

export async function getUserById(id: number): Promise<User> {
    return fetchWithAuth<User>(`/users/${id}`);
}

// ============ CHATS API ============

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

// ============ MESSAGES API ============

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

// ============ CHATBOT API ============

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
