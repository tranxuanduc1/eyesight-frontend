import React from 'react';

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title?: string;
}

export default function Modal({ open, onClose, children, title }: ModalProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6">
                {title && (
                    <h2 className="text-base font-semibold text-slate-900 mb-4">{title}</h2>
                )}
                {children}
            </div>
        </div>
    );
}
