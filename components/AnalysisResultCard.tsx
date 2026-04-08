'use client';

import { useState } from 'react';
import type { DrResult, OcularResult } from '@/types';

interface AnalysisResultCardProps {
    dr?: DrResult;
    ocular?: OcularResult;
    loading?: boolean;
}

function ConfidenceBar({ value }: { value: number }) {
    const pct = Math.round(Math.min(Math.max(value * 100, 0), 100));
    return (
        <div className="mt-1">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Confidence</span>
                <span>{pct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-rose-500 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}

function SkeletonBlock() {
    return (
        <div className="animate-pulse space-y-2">
            <div className="h-3 bg-slate-200 rounded w-1/3" />
            <div className="h-4 bg-slate-200 rounded w-2/3" />
            <div className="h-1.5 bg-slate-200 rounded w-full" />
        </div>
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
                        <>
                            <p className="font-semibold text-slate-900">{dr.label}</p>
                            <ConfidenceBar value={dr.prediction} />
                        </>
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
                        <>
                            <p className="font-semibold text-slate-900">{ocular.label}</p>
                            <ConfidenceBar value={ocular.prediction} />
                        </>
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
