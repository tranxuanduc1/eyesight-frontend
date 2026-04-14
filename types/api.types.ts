import type { MessageType } from './chat.types';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    access_token: string;
}

export interface RegisterRequest {
    email: string;
    name: string;
    password: string;
}

export interface CreateChatRequest {
    userId: number;
    title?: string;
}

export interface UpdateChatRequest {
    title: string;
}

export interface CreateMessageRequest {
    content?: string;
    messageType: MessageType;
    mediaUrl?: string;
    mediaType?: string;
    metadata?: Record<string, unknown>;
}

export interface ChatbotMessageParams {
    chat_id: number;
    prompt: string;
    age?: number;
    gender?: string;
    fundus_right?: File | null;
    fundus_left?: File | null;
}
