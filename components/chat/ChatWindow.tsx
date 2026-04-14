'use client';

import { useRef, useEffect } from 'react';
import type { Message } from '@/types/chat.types';
import type { DrResult, OcularResult } from '@/types/sse.types';
import MessageBubble from './MessageBubble';
import AnalysisResultCard from '@/components/analysis/AnalysisResultCard';

interface ChatWindowProps {
    messages: Message[];
    isLoading?: boolean;
    streamingContent?: string;
    streamingResults?: { dr?: DrResult; ocular?: OcularResult };
    isStreaming?: boolean;
}

export default function ChatWindow({
    messages,
    isLoading = false,
    streamingContent = '',
    streamingResults = {},
    isStreaming = false,
}: ChatWindowProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, streamingContent, isStreaming]);

    if (messages.length === 0 && !isLoading && !isStreaming) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-1">Start a conversation</h3>
                <p className="text-sm text-slate-500 max-w-sm">
                    Ask me anything about eye health, vision care, or upload fundus images for AI analysis.
                </p>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto px-4 py-5">
            <div className="max-w-3xl mx-auto">
                {messages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        message={message}
                        isUser={message.is_belonging_to_user ?? message.isUser ?? false}
                    />
                ))}

                {/* Live streaming bubble */}
                {isStreaming && (
                    <div className="flex justify-start mb-4">
                        <div className="max-w-[80%] md:max-w-[70%]">
                            {(streamingResults.dr || streamingResults.ocular) && (
                                <AnalysisResultCard
                                    dr={streamingResults.dr}
                                    ocular={streamingResults.ocular}
                                    loading={!streamingResults.dr && !streamingResults.ocular}
                                />
                            )}
                            <div className="px-4 py-3 bg-white border border-slate-200 rounded-2xl rounded-bl-sm shadow-sm text-sm text-slate-900 leading-relaxed">
                                {streamingContent ? (
                                    <span>
                                        {streamingContent}
                                        <span className="inline-block w-0.5 h-4 bg-slate-700 ml-0.5 animate-cursor-blink" />
                                    </span>
                                ) : (
                                    <div className="flex items-center gap-1 py-0.5">
                                        <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                                        <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                                        <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Non-streaming loading indicator (fallback) */}
                {isLoading && !isStreaming && (
                    <div className="flex justify-start mb-4">
                        <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
                            <div className="flex items-center gap-1">
                                <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                                <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                                <div className="w-2 h-2 bg-rose-400 rounded-full typing-dot" />
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>
        </div>
    );
}
