'use client';

import type { Message, Attachment } from '@/types/chat.types';
import type { DrResult, OcularResult } from '@/types/sse.types';
import AnalysisResultCard from '@/components/analysis/AnalysisResultCard';

interface MessageBubbleProps {
    message: Message;
    isUser: boolean;
}

interface ParsedAttachments {
    patientInfo: { age?: string; gender?: string } | null;
    fundusImageUrls: string[];
    drResult: DrResult | null;
    ocularResult: OcularResult | null;
}

function parseAttachments(attachments: Attachment[]): ParsedAttachments {
    const result: ParsedAttachments = {
        patientInfo: null,
        fundusImageUrls: [],
        drResult: null,
        ocularResult: null,
    };

    for (const att of attachments) {
        if (att.image) {
            result.fundusImageUrls.push(att.image);
        }
        if (att.content) {
            try {
                const parsed = JSON.parse(att.content);
                if (parsed.route !== undefined) {
                    // DR result — has a `route` field
                    result.drResult = parsed as DrResult;
                } else if (parsed.raw_outputs !== undefined && parsed.label !== undefined) {
                    // Ocular result
                    result.ocularResult = parsed as OcularResult;
                } else {
                    // Patient info
                    result.patientInfo = {
                        age: parsed.age != null ? String(parsed.age) : undefined,
                        gender: parsed.gender != null ? String(parsed.gender) : undefined,
                    };
                }
            } catch {
                // skip malformed content
            }
        }
    }

    return result;
}

export default function MessageBubble({ message, isUser }: MessageBubbleProps) {
    const formatTime = (dateString: string) =>
        new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const attachments = message.attachments ?? [];
    const { patientInfo, fundusImageUrls, drResult, ocularResult } = parseAttachments(attachments);
    const hasAnalysis = drResult !== null || ocularResult !== null;
    const hasUserAttachment = patientInfo !== null || fundusImageUrls.length > 0;

    const renderContent = () => {
        switch (message.messageType) {
            case 'IMAGE':
                return (
                    <div className="space-y-2">
                        {message.content && <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>}
                        {message.mediaUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={message.mediaUrl} alt="Shared image" className="max-w-xs rounded-lg" loading="lazy" />
                        )}
                    </div>
                );

            case 'FILE':
                return (
                    <div className="space-y-2">
                        {message.content && <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>}
                        {message.mediaUrl && (
                            <a
                                href={message.mediaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs ${
                                    isUser ? 'bg-white/20 hover:bg-white/30' : 'bg-slate-50 hover:bg-slate-100'
                                } transition-colors`}
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                {message.mediaType || 'Download File'}
                            </a>
                        )}
                    </div>
                );

            case 'TEXT':
            default:
                return <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>;
        }
    };

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div className={`max-w-[80%] md:max-w-[70%] ${!isUser ? 'w-full' : ''}`}>
                {/* Analysis results card — above assistant message */}
                {!isUser && hasAnalysis && (
                    <AnalysisResultCard dr={drResult ?? undefined} ocular={ocularResult ?? undefined} />
                )}

                {/* Message bubble */}
                <div
                    className={`
                        px-4 py-3 rounded-2xl
                        ${isUser
                            ? 'bg-rose-500 text-white rounded-br-sm'
                            : 'bg-white border border-slate-200 text-slate-900 rounded-bl-sm shadow-sm'
                        }
                    `}
                >
                    {renderContent()}
                    <p className={`text-xs mt-2 ${isUser ? 'text-white/60' : 'text-slate-400'}`}>
                        {formatTime(message.createdAt)}
                    </p>
                </div>

                {/* User message attachments — below the bubble */}
                {isUser && hasUserAttachment && (
                    <div className="mt-2 flex flex-col items-end gap-2">
                        {/* Patient info badges */}
                        {patientInfo && (patientInfo.age || patientInfo.gender) && (
                            <div className="flex gap-1.5 flex-wrap justify-end">
                                {patientInfo.age && (
                                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-medium">
                                        Age: {patientInfo.age}
                                    </span>
                                )}
                                {patientInfo.gender && (
                                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-medium capitalize">
                                        {patientInfo.gender}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Fundus image thumbnails */}
                        {fundusImageUrls.length > 0 && (
                            <div className="flex gap-2 flex-wrap justify-end">
                                {fundusImageUrls.map((url, i) => (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        key={i}
                                        src={url}
                                        alt={`Fundus image ${i + 1}`}
                                        className="w-24 h-24 object-cover rounded-lg border border-rose-200 shadow-sm"
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
