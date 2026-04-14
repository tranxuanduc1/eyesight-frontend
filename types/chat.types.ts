import type { User } from './user.types';

export type MessageType = 'TEXT' | 'IMAGE' | 'FILE';

export interface Attachment {
    id: number;
    messageId: number;
    content?: string | null;
    image?: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface Message {
    id: number;
    chatId: number;
    content?: string;
    messageType: MessageType;
    mediaUrl?: string;
    mediaType?: string;
    metadata?: Record<string, unknown>;
    createdAt: string;
    updatedAt: string;
    is_belonging_to_user?: boolean;
    isUser?: boolean;
    attachments?: Attachment[];
}

export interface Chat {
    id: number;
    userId: number;
    title?: string;
    createdAt: string;
    updatedAt: string;
    user?: User;
    messages?: Message[];
}
