'use client';

import { useRef } from 'react';
import { XMarkIcon, PhotoIcon } from '@heroicons/react/24/outline';

interface PatientInfoPanelProps {
    age: string;
    onAgeChange: (v: string) => void;
    gender: string;
    onGenderChange: (v: string) => void;
    fundusRight: File | null;
    onFundusRightChange: (f: File | null) => void;
    fundusLeft: File | null;
    onFundusLeftChange: (f: File | null) => void;
    isOpen: boolean;
}

function FundusUploadZone({
    label,
    file,
    onChange,
}: {
    label: string;
    file: File | null;
    onChange: (f: File | null) => void;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const preview = file ? URL.createObjectURL(file) : null;

    return (
        <div>
            <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
            {file && preview ? (
                <div className="relative rounded-md overflow-hidden border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={preview} alt={label} className="w-full h-24 object-cover" />
                    <button
                        onClick={() => onChange(null)}
                        className="absolute top-1 right-1 p-0.5 bg-white/80 rounded-full hover:bg-white transition-colors"
                    >
                        <XMarkIcon className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                    <p className="px-2 py-1 text-xs text-slate-500 truncate bg-white border-t border-slate-100">
                        {file.name}
                    </p>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="w-full h-20 flex flex-col items-center justify-center gap-1 border border-dashed border-slate-300 rounded-md text-slate-400 hover:border-rose-400 hover:text-rose-400 transition-colors text-xs"
                >
                    <PhotoIcon className="w-5 h-5" />
                    <span>Click to upload</span>
                </button>
            )}
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onChange(e.target.files?.[0] ?? null)}
            />
        </div>
    );
}

export default function PatientInfoPanel({
    age,
    onAgeChange,
    gender,
    onGenderChange,
    fundusRight,
    onFundusRightChange,
    fundusLeft,
    onFundusLeftChange,
    isOpen,
}: PatientInfoPanelProps) {
    return (
        <aside
            className={`
                hidden md:flex flex-col flex-shrink-0
                border-l border-slate-200 bg-white
                transition-all duration-300 overflow-hidden
                ${isOpen ? 'w-72' : 'w-0'}
            `}
        >
            <div className="flex-1 overflow-y-auto p-4 space-y-5 min-w-72">
                {/* Header */}
                <div className="pb-3 border-b border-slate-100">
                    <h2 className="text-sm font-semibold text-slate-900">Patient Information</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Optional — improves analysis accuracy</p>
                </div>

                {/* Age */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Age</label>
                    <input
                        type="number"
                        min={1}
                        max={120}
                        value={age}
                        onChange={(e) => onAgeChange(e.target.value)}
                        placeholder="e.g. 45"
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200"
                    />
                </div>

                {/* Gender */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Gender</label>
                    <select
                        value={gender}
                        onChange={(e) => onGenderChange(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-slate-50 text-slate-900 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200"
                    >
                        <option value="">Not specified</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {/* Fundus Images */}
                <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                        Fundus Images
                    </p>
                    <FundusUploadZone
                        label="Right Eye"
                        file={fundusRight}
                        onChange={onFundusRightChange}
                    />
                    <FundusUploadZone
                        label="Left Eye"
                        file={fundusLeft}
                        onChange={onFundusLeftChange}
                    />
                </div>
            </div>
        </aside>
    );
}
