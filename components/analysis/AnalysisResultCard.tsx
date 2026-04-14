'use client';

import { useState } from 'react';
import type { DrResult, OcularResult } from '@/types/sse.types';

interface AnalysisResultCardProps {
    dr?: DrResult;
    ocular?: OcularResult;
    loading?: boolean;
}

function ConfidenceBar({ label, value, highlight = false }: { label: string; value: number; highlight?: boolean }) {
    const pct = Math.round(Math.min(Math.max(value * 100, 0), 100));
    return (
        <div className="mt-1.5">
            <div className="flex justify-between text-xs text-slate-500 mb-0.5">
                <span className={highlight ? 'font-semibold text-rose-600' : ''}>{label}</span>
                <span className={highlight ? 'font-semibold text-rose-600' : ''}>{pct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${highlight ? 'bg-rose-500' : 'bg-slate-400'}`}
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}

const DR_GRADES = ['No DR', 'Mild', 'Moderate', 'Severe', 'Proliferative'];

function DrGradeScale({ prediction }: { prediction: number }) {
    return (
        <div className="flex gap-1 mt-1.5">
            {DR_GRADES.map((g, i) => (
                <div
                    key={i}
                    className={`flex-1 text-center text-[10px] py-0.5 rounded font-medium border transition-colors ${
                        i === prediction
                            ? 'bg-rose-500 text-white border-rose-500'
                            : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}
                >
                    {g}
                </div>
            ))}
        </div>
    );
}

const OCULAR_CODES: Array<{ code: keyof OcularResult['raw_outputs']; name: string }> = [
    { code: 'N', name: 'Normal' },
    { code: 'D', name: 'Diabetic Retinopathy' },
    { code: 'G', name: 'Glaucoma' },
    { code: 'C', name: 'Cataract' },
    { code: 'A', name: 'Age-related Macular Degeneration' },
    { code: 'H', name: 'Hypertension' },
    { code: 'M', name: 'Myopia' },
    { code: 'O', name: 'Other diseases' },
];

function SkeletonBlock() {
    return (
        <div className="animate-pulse space-y-2">
            <div className="h-3 bg-slate-200 rounded w-1/3" />
            <div className="h-4 bg-slate-200 rounded w-2/3" />
            <div className="h-1.5 bg-slate-200 rounded w-full" />
        </div>
    );
}

function DrSection({ dr }: { dr: DrResult }) {
    const ro = dr.raw_outputs as Record<string, number>;
    const isHighRoute = 'p_ge3' in ro;

    return (
        <>
            <p className="font-semibold text-slate-900">{dr.label}</p>
            <DrGradeScale prediction={dr.prediction} />
            <div className="mt-2 space-y-0.5">
                <ConfidenceBar label="High severity probability" value={ro.p_m1_high} />
                {isHighRoute ? (
                    <>
                        <ConfidenceBar label="Severe+ probability (≥ grade 3)" value={ro.p_ge3} />
                        <ConfidenceBar label="Proliferative probability (grade 4)" value={ro.p_ge4} />
                    </>
                ) : (
                    <ConfidenceBar label="Mild DR probability (grade 1)" value={ro.p_m2_one} />
                )}
            </div>
        </>
    );
}

function OcularSection({ ocular }: { ocular: OcularResult }) {
    const detected = new Set(ocular.prediction.split(',').map((s) => s.trim()).filter(Boolean));

    return (
        <>
            <p className="font-semibold text-slate-900">{ocular.label || 'Normal'}</p>
            <div className="mt-2 space-y-0.5">
                {OCULAR_CODES.map(({ code, name }) => (
                    <ConfidenceBar
                        key={code}
                        label={name}
                        value={ocular.raw_outputs[code]}
                        highlight={detected.has(code)}
                    />
                ))}
            </div>
        </>
    );
}

export default function AnalysisResultCard({ dr, ocular, loading = false }: AnalysisResultCardProps) {
    const [detailsOpen, setDetailsOpen] = useState(false);

    if (!loading && !dr && !ocular) return null;

    return (
        <div className="mb-3 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm text-sm">
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-200">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Analysis Results
                </span>
            </div>

            <div className="p-3 space-y-3">
                {/* DR Result */}
                <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Diabetic Retinopathy</p>
                    {loading && !dr ? (
                        <SkeletonBlock />
                    ) : dr ? (
                        <DrSection dr={dr} />
                    ) : (
                        <p className="text-slate-400 italic text-xs">No DR result</p>
                    )}
                </div>

                {/* Divider */}
                <div className="border-t border-slate-100" />

                {/* Ocular Result */}
                <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">Ocular Disease</p>
                    {loading && !ocular ? (
                        <SkeletonBlock />
                    ) : ocular ? (
                        <OcularSection ocular={ocular} />
                    ) : (
                        <p className="text-slate-400 italic text-xs">No ocular result</p>
                    )}
                </div>

                {/* Raw details toggle */}
                {(dr || ocular) && (
                    <>
                        <button
                            onClick={() => setDetailsOpen((o) => !o)}
                            className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors"
                        >
                            <svg
                                className={`w-3 h-3 transition-transform ${detailsOpen ? 'rotate-90' : ''}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            {detailsOpen ? 'Hide details' : 'Show details'}
                        </button>
                        {detailsOpen && (
                            <pre className="text-xs bg-slate-50 rounded p-2 overflow-x-auto text-slate-600 border border-slate-100">
                                {JSON.stringify({ dr: dr?.raw_outputs, ocular: ocular?.raw_outputs }, null, 2)}
                            </pre>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
