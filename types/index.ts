// User types
export interface User {
  id: number;
  email: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

// Chat types
export interface Chat {
  id: number;
  userId: number;
  title?: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  messages?: Message[];
}

// Message types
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
  isUser?: boolean; // Client-side fallback flag
  attachments?: Attachment[];
}

// API Response types
export interface LoginResponse {
  access_token: string;
}

// API Request types
export interface LoginRequest {
  email: string;
  password: string;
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

// SSE / Chatbot streaming types
export interface DrResult {
  prediction: number; // grade 0–4
  label: string;
  route: string;
  raw_outputs:
    | { p_m1_high: number; p_m2_one: number }
    | { p_m1_high: number; p_ge3: number; p_ge4: number };
}

export interface OcularResult {
  prediction: string; // comma-separated disease codes, e.g. "D,G"
  label: string;
  raw_outputs: { N: number; D: number; G: number; C: number; A: number; H: number; M: number; O: number };
}

export type ChatbotSSEEvent =
  | { type: 'dr_result'; data: DrResult }
  | { type: 'ocular_result'; data: OcularResult }
  | { type: 'delta'; delta: string }
  | { type: 'error'; message: string }
  | { type: 'done' };

export interface ChatbotMessageParams {
  chat_id: number;
  prompt: string;
  age?: number;
  gender?: string;
  fundus_right?: File | null;
  fundus_left?: File | null;
}
