import React from 'react';

interface BadgeProps {
    variant?: 'default' | 'success' | 'warning' | 'danger';
    children: React.ReactNode;
    className?: string;
}

export default function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
    const variants = {
        default: 'bg-slate-100 text-slate-700',
        success: 'bg-emerald-100 text-emerald-700',
        warning: 'bg-amber-100 text-amber-700',
        danger: 'bg-rose-100 text-rose-700',
    };
    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}
