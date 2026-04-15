'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { PaperAirplaneIcon, PaperClipIcon, XMarkIcon, InformationCircleIcon } from '@heroicons/react/24/solid';

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
const ALLOWED_EXTS = ['.png', '.jpg', '.jpeg'];

function validateFile(file: File): string | null {
    const ext = '.' + (file.name.split('.').pop()?.toLowerCase() ?? '');
    if (!ALLOWED_TYPES.includes(file.type) && !ALLOWED_EXTS.includes(ext)) {
        return `".${file.name.split('.').pop()}" is not supported. Please use PNG, JPG, or JPEG only.`;
    }
    return null;
}

interface PatientData {
    age?: string;
    gender?: string;
    fundusRight?: File | null;
    fundusLeft?: File | null;
}

interface ChatInputProps {
    onSendMessage: (message: string, patientData: PatientData) => void;
    isLoading?: boolean;
    disabled?: boolean;
    placeholder?: string;
    serverError?: string | null;
}

function FundusUploadButton({
    label,
    file,
    onFileChange,
    onRemove,
    onError,
}: {
    label: string;
    file: File | null;
    onFileChange: (f: File | null) => void;
    onRemove: () => void;
    onError: (msg: string) => void;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreview(null);
        }
    }, [file]);

    const handleFile = (f: File | null | undefined) => {
        if (!f) return;
        const err = validateFile(f);
        if (err) { onError(err); return; }
        onFileChange(f);
    };

    return (
        <div>
            <p className="text-xs text-zinc-500 mb-1.5">{label}</p>
            {file && preview ? (
                <div className="relative w-full h-20 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700">
                    <Image src={preview} alt={label} fill className="object-cover" />
                    <button
                        onClick={onRemove}
                        className="absolute top-1 right-1 p-0.5 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                        <XMarkIcon className="w-3.5 h-3.5" />
                    </button>
                    <p className="absolute bottom-1 left-1 text-xs text-white/80 bg-black/40 px-1 rounded truncate max-w-[90%]">
                        {file.name}
                    </p>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        handleFile(e.dataTransfer.files[0]);
                    }}
                    className={`w-full h-20 rounded-lg border border-dashed flex flex-col items-center justify-center gap-1 transition-colors ${
                        isDragging
                            ? 'border-rose-400 bg-rose-50 text-rose-500'
                            : 'border-zinc-600 text-zinc-500 hover:border-zinc-400 hover:text-zinc-300'
                    }`}
                >
                    <PaperClipIcon className="w-4 h-4" />
                    <span className="text-xs">{isDragging ? 'Drop image here' : 'Upload or drag image'}</span>
                </button>
            )}
            <input
                ref={inputRef}
                type="file"
                accept=".png,.jpg,.jpeg"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
            />
        </div>
    );
}

export default function ChatInput({
    onSendMessage,
    isLoading = false,
    disabled = false,
    placeholder = 'Ask about eye health...',
    serverError = null,
}: ChatInputProps) {
    const [message, setMessage] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [fundusRight, setFundusRight] = useState<File | null>(null);
    const [fundusLeft, setFundusLeft] = useState<File | null>(null);
    const [showPopover, setShowPopover] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    }, [message]);

    // Auto-dismiss upload error after 4 s
    useEffect(() => {
        if (!uploadError) return;
        const t = setTimeout(() => setUploadError(null), 4000);
        return () => clearTimeout(t);
    }, [uploadError]);

    // Close popover on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
                setShowPopover(false);
            }
        };
        if (showPopover) document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [showPopover]);

    const hasAttachments = age || gender || fundusRight || fundusLeft;

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (message.trim() && !isLoading && !disabled) {
            onSendMessage(message.trim(), { age, gender, fundusRight, fundusLeft });
            setMessage('');
            setAge('');
            setGender('');
            setFundusRight(null);
            setFundusLeft(null);
            setShowPopover(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const canSend = message.trim() && !isLoading && !disabled;

    return (
        <div className="px-4 pb-4 pt-2 bg-white flex-shrink-0">
            <div className="max-w-3xl mx-auto relative">
                {/* Attachment popover */}
                {showPopover && (
                    <div
                        ref={popoverRef}
                        className="absolute bottom-full left-0 mb-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-10"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-slate-800">Patient Info</p>
                            <button
                                onClick={() => setShowPopover(false)}
                                className="p-0.5 text-slate-400 hover:text-slate-600 rounded"
                            >
                                <XMarkIcon className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex gap-3 mb-4">
                            <div className="flex-1">
                                <label className="block text-xs text-zinc-500 mb-1">Age</label>
                                <input
                                    type="number"
                                    min={1}
                                    max={120}
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    placeholder="e.g. 45"
                                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs text-zinc-500 mb-1">Gender</label>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-100"
                                >
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        {uploadError && (
                            <div className="flex items-start gap-2 p-2.5 mb-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                                <InformationCircleIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                <span>{uploadError}</span>
                            </div>
                        )}

                        <div className="space-y-3">
                            <FundusUploadButton
                                label="Right Eye Fundus"
                                file={fundusRight}
                                onFileChange={setFundusRight}
                                onRemove={() => setFundusRight(null)}
                                onError={setUploadError}
                            />
                            <FundusUploadButton
                                label="Left Eye Fundus"
                                file={fundusLeft}
                                onFileChange={setFundusLeft}
                                onRemove={() => setFundusLeft(null)}
                                onError={setUploadError}
                            />
                        </div>
                    </div>
                )}

                {serverError && (
                    <div className="flex items-start gap-2 p-2.5 mb-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
                        <InformationCircleIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>{serverError}</span>
                    </div>
                )}

                {/* Input container */}
                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-slate-200 bg-white shadow-sm focus-within:border-slate-300 focus-within:shadow transition-shadow"
                >
                    {/* Chips row */}
                    {hasAttachments && (
                        <div className="flex flex-wrap gap-1.5 px-3 pt-3">
                            {age && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                                    Age: {age}
                                    <button type="button" onClick={() => setAge('')} className="hover:text-rose-900">
                                        <XMarkIcon className="w-3 h-3" />
                                    </button>
                                </span>
                            )}
                            {gender && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs capitalize">
                                    {gender}
                                    <button type="button" onClick={() => setGender('')} className="hover:text-rose-900">
                                        <XMarkIcon className="w-3 h-3" />
                                    </button>
                                </span>
                            )}
                            {fundusRight && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs">
                                    R: {fundusRight.name.length > 14 ? fundusRight.name.slice(0, 14) + '…' : fundusRight.name}
                                    <button type="button" onClick={() => setFundusRight(null)} className="hover:text-blue-900">
                                        <XMarkIcon className="w-3 h-3" />
                                    </button>
                                </span>
                            )}
                            {fundusLeft && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs">
                                    L: {fundusLeft.name.length > 14 ? fundusLeft.name.slice(0, 14) + '…' : fundusLeft.name}
                                    <button type="button" onClick={() => setFundusLeft(null)} className="hover:text-blue-900">
                                        <XMarkIcon className="w-3 h-3" />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}

                    {/* Textarea */}
                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        disabled={disabled || isLoading}
                        rows={1}
                        className="w-full resize-none bg-transparent px-4 py-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none max-h-[200px] scrollbar-hide"
                    />

                    {/* Toolbar */}
                    <div className="flex items-center justify-between px-3 pb-3">
                        <button
                            type="button"
                            onClick={() => setShowPopover((p) => !p)}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                                showPopover || hasAttachments
                                    ? 'bg-rose-50 text-rose-600 border border-rose-200'
                                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                            }`}
                        >
                            <PaperClipIcon className="w-4 h-4" />
                            <span className="text-xs">Attach</span>
                        </button>

                        <button
                            type="submit"
                            disabled={!canSend}
                            className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
                                canSend
                                    ? 'bg-rose-500 text-white hover:bg-rose-600 cursor-pointer'
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                            }`}
                        >
                            {isLoading ? (
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                            ) : (
                                <PaperAirplaneIcon className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </form>

                <p className="text-xs text-slate-400 text-center mt-1.5">
                    Enter to send · Shift+Enter for new line
                </p>
            </div>
        </div>
    );
}
