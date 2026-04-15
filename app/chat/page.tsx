'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import ChatWindow from '@/components/chat/ChatWindow';
import ChatInput from '@/components/chat/ChatInput';
import {
    getChatsByUserId,
    createChat,
    updateChat,
    deleteChat,
} from '@/lib/services/chat.service';
import {
    getMessagesByChatId,
    streamChatbotMessage,
} from '@/lib/services/message.service';
import type { Chat, Message, Attachment } from '@/types/chat.types';
import type { DrResult, OcularResult } from '@/types/sse.types';

interface PatientData {
    age?: string;
    gender?: string;
    fundusRight?: File | null;
    fundusLeft?: File | null;
}

function parseFriendlyError(raw: string): string {
    if (/cannot decode image|unrecognized format/i.test(raw))
        return 'The uploaded image could not be processed. Please upload a valid PNG, JPG, or JPEG file.';
    return 'Something went wrong while processing your message. Please try again.';
}

export default function ChatPage() {
    const { user, isLoading: authLoading, isAuthenticated, logout } = useAuth();
    const router = useRouter();

    // Core chat state
    const [chats, setChats] = useState<Chat[]>([]);
    const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoadingChats, setIsLoadingChats] = useState(true);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);

    // Streaming state
    const [isStreaming, setIsStreaming] = useState(false);
    const [streamingContent, setStreamingContent] = useState('');
    const [streamingResults, setStreamingResults] = useState<{ dr?: DrResult; ocular?: OcularResult }>({});
    const [streamingError, setStreamingError] = useState<string | null>(null);

    // UI state
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Blob URLs created for optimistic attachment previews — revoked after reload
    const blobUrlsRef = useRef<string[]>([]);

    const selectedChat = chats.find((c) => c.id === selectedChatId);

    // Redirect if not authenticated
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [authLoading, isAuthenticated, router]);

    // Load chats
    useEffect(() => {
        if (!user) return;

        const loadChats = async () => {
            try {
                setIsLoadingChats(true);
                const userChats = await getChatsByUserId(user.id);
                userChats.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                setChats(userChats);
                if (userChats.length > 0 && !selectedChatId) {
                    setSelectedChatId(userChats[0].id);
                }
            } catch (error) {
                console.error('Failed to load chats:', error);
            } finally {
                setIsLoadingChats(false);
            }
        };

        loadChats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    // Load messages when chat is selected
    useEffect(() => {
        if (!selectedChatId) {
            setMessages([]);
            return;
        }

        const loadMessages = async () => {
            try {
                setIsLoadingMessages(true);
                const chatMessages = await getMessagesByChatId(selectedChatId);
                const processed = chatMessages.map((msg) => ({
                    ...msg,
                    isUser: msg.is_belonging_to_user ?? false,
                }));
                setMessages(processed);
            } catch (error) {
                console.error('Failed to load messages:', error);
            } finally {
                setIsLoadingMessages(false);
            }
        };

        loadMessages();
    }, [selectedChatId]);

    const handleNewChat = useCallback(async () => {
        if (!user) return;
        try {
            const newChat = await createChat({ userId: user.id, title: 'New Chat' });
            setChats((prev) => [newChat, ...prev]);
            setSelectedChatId(newChat.id);
            setMessages([]);
            setSidebarOpen(false);
        } catch (error) {
            console.error('Failed to create chat:', error);
        }
    }, [user]);

    const handleSelectChat = useCallback((chatId: number) => {
        setSelectedChatId(chatId);
        setSidebarOpen(false);
    }, []);

    const handleDeleteChat = useCallback(async (chatId: number) => {
        try {
            await deleteChat(chatId);
            setChats((prev) => prev.filter((c) => c.id !== chatId));
            if (selectedChatId === chatId) {
                setSelectedChatId(null);
                setMessages([]);
            }
        } catch (error) {
            console.error('Failed to delete chat:', error);
        }
    }, [selectedChatId]);

    const handleUpdateChat = useCallback(async (chatId: number, title: string) => {
        try {
            const updated = await updateChat(chatId, { title });
            setChats((prev) => prev.map((c) => (c.id === chatId ? updated : c)));
        } catch (error) {
            console.error('Failed to update chat:', error);
        }
    }, []);

    const handleUpdateTitle = useCallback((title: string) => {
        if (selectedChatId) handleUpdateChat(selectedChatId, title);
    }, [selectedChatId, handleUpdateChat]);

    const handleSendMessage = useCallback(async (content: string, patientData: PatientData) => {
        if (!content.trim() || isStreaming) return;

        setStreamingError(null);

        let chatId = selectedChatId;

        // Auto-create chat if none selected
        if (!chatId) {
            if (!user) return;
            try {
                const newChat = await createChat({ userId: user.id, title: content.slice(0, 50) });
                setChats((prev) => [newChat, ...prev]);
                setSelectedChatId(newChat.id);
                chatId = newChat.id;
            } catch (error) {
                console.error('Failed to create chat:', error);
                return;
            }
        }

        // Build optimistic attachments from patient data
        const now = new Date().toISOString();
        const optimisticAttachments: Attachment[] = [];

        if (patientData.age || patientData.gender) {
            optimisticAttachments.push({
                id: -1,
                messageId: -1,
                content: JSON.stringify({
                    ...(patientData.age ? { age: patientData.age } : {}),
                    ...(patientData.gender ? { gender: patientData.gender } : {}),
                }),
                image: null,
                createdAt: now,
                updatedAt: now,
            });
        }

        if (patientData.fundusRight) {
            const url = URL.createObjectURL(patientData.fundusRight);
            blobUrlsRef.current.push(url);
            optimisticAttachments.push({ id: -2, messageId: -1, content: null, image: url, createdAt: now, updatedAt: now });
        }

        if (patientData.fundusLeft) {
            const url = URL.createObjectURL(patientData.fundusLeft);
            blobUrlsRef.current.push(url);
            optimisticAttachments.push({ id: -3, messageId: -1, content: null, image: url, createdAt: now, updatedAt: now });
        }

        // Optimistic user message (temporary, id=-1)
        const optimisticMsg: Message = {
            id: -1,
            chatId,
            content,
            messageType: 'TEXT',
            createdAt: now,
            updatedAt: now,
            is_belonging_to_user: true,
            isUser: true,
            attachments: optimisticAttachments,
        };
        setMessages((prev) => {
            // Use first message content as chat title (optimistic update)
            if (prev.length === 0) {
                const chat = chats.find((c) => c.id === chatId);
                if (chat && (chat.title === 'New Chat' || !chat.title)) {
                    const newTitle = content.slice(0, 50) + (content.length > 50 ? '...' : '');
                    handleUpdateChat(chatId, newTitle);
                }
            }
            return [...prev, optimisticMsg];
        });

        // Start streaming
        setIsStreaming(true);
        setStreamingContent('');
        setStreamingResults({});

        try {
            await streamChatbotMessage(
                {
                    chat_id: chatId,
                    prompt: content,
                    age: patientData.age ? parseInt(patientData.age, 10) : undefined,
                    gender: patientData.gender || undefined,
                    fundus_right: patientData.fundusRight ?? null,
                    fundus_left: patientData.fundusLeft ?? null,
                },
                (event) => {
                    if (event.type === 'dr_result') {
                        setStreamingResults((prev) => ({ ...prev, dr: event.data }));
                    } else if (event.type === 'ocular_result') {
                        setStreamingResults((prev) => ({ ...prev, ocular: event.data }));
                    } else if (event.type === 'delta') {
                        setStreamingContent((prev) => prev + event.delta);
                    } else if (event.type === 'error') {
                        console.error('SSE error:', event.message);
                        setStreamingError(parseFriendlyError(event.message ?? ''));
                    }
                }
            );
        } catch (error) {
            console.error('Streaming error:', error);
            setStreamingError(parseFriendlyError(error instanceof Error ? error.message : ''));
        } finally {
            // Reload messages from backend BEFORE clearing streaming state so
            // there is no gap where the assistant message disappears.
            try {
                const chatMessages = await getMessagesByChatId(chatId);
                const processed = chatMessages.map((msg) => ({
                    ...msg,
                    isUser: msg.is_belonging_to_user ?? false,
                }));
                setMessages(processed);
            } catch (error) {
                console.error('Failed to reload messages:', error);
            }

            // Clear streaming state only after persisted messages are visible
            setIsStreaming(false);
            setStreamingContent('');
            setStreamingResults({});

            // Revoke blob URLs created for optimistic attachment previews
            blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
            blobUrlsRef.current = [];

        }
    }, [selectedChatId, user, isStreaming, chats, handleUpdateChat]);

    if (authLoading || !isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-3 border-rose-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-slate-500">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex bg-slate-50 overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                chats={chats}
                selectedChatId={selectedChatId}
                onSelectChat={handleSelectChat}
                onNewChat={handleNewChat}
                onDeleteChat={handleDeleteChat}
                onUpdateChat={handleUpdateChat}
                onLogout={logout}
                isOpen={sidebarOpen}
                onToggle={() => setSidebarOpen(!sidebarOpen)}
            />

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                <Header
                    title={selectedChat?.title}
                    onUpdateTitle={selectedChatId ? handleUpdateTitle : undefined}
                    userName={user?.name || user?.email}
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                />

                {isLoadingChats ? (
                    <div className="flex-1 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />
                            <p className="text-sm text-slate-500">Loading chats...</p>
                        </div>
                    </div>
                ) : selectedChatId ? (
                    <>
                        <ChatWindow
                            messages={messages}
                            isLoading={isLoadingMessages}
                            streamingContent={streamingContent}
                            streamingResults={streamingResults}
                            isStreaming={isStreaming}
                        />
                        <ChatInput
                            onSendMessage={handleSendMessage}
                            isLoading={isStreaming}
                            placeholder="Ask about eye health, upload fundus images for analysis..."
                            serverError={streamingError}
                        />
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center px-4">
                        <div className="text-center max-w-md">
                            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <img src="/logo_eyesight.png" alt="Eyesight" className="w-16 h-16 rounded-2xl" />
                            </div>
                            <h2 className="text-xl font-semibold text-slate-900 mb-2">Welcome to Eyesight</h2>
                            <p className="text-sm text-slate-500 mb-6">
                                Your AI-powered medical assistant for eye health and vision care. Upload fundus images for DR and ocular disease analysis.
                            </p>
                            <button
                                onClick={handleNewChat}
                                className="px-5 py-2.5 bg-rose-500 text-white text-sm font-medium rounded-md hover:bg-rose-600 transition-colors"
                            >
                                Start New Chat
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
