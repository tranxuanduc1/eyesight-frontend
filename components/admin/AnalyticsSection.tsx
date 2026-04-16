'use client';

import { useEffect, useState } from 'react';
import LineChart from './LineChart';
import { getUsersAnalytics, getMessagesAnalytics } from '@/lib/repositories/analytics.repository';
import type { AnalyticsData } from '@/lib/repositories/analytics.repository';

type Interval = 'day' | 'week' | 'month';

function formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}

export default function AnalyticsSection() {
    const [interval, setIntervalValue] = useState<Interval>('day');
    const [usersData, setUsersData] = useState<AnalyticsData | null>(null);
    const [messagesData, setMessagesData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const today = new Date();
        const start = new Date(today);
        start.setDate(today.getDate() - 30);

        const startStr = formatDate(start);
        const endStr = formatDate(today);

        setLoading(true);
        setError(null);

        Promise.all([
            getUsersAnalytics(startStr, endStr, interval),
            getMessagesAnalytics(startStr, endStr, interval),
        ])
            .then(([users, messages]) => {
                setUsersData(users);
                setMessagesData(messages);
            })
            .catch((err: Error) => setError(err.message))
            .finally(() => setLoading(false));
    }, [interval]);

    return (
        <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-slate-900">
                    Analytics{' '}
                    <span className="text-sm text-slate-400 font-normal">— last 30 days</span>
                </h2>
                <div className="flex gap-1">
                    {(['day', 'week', 'month'] as Interval[]).map((iv) => (
                        <button
                            key={iv}
                            onClick={() => setIntervalValue(iv)}
                            className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors capitalize ${
                                interval === iv
                                    ? 'bg-rose-500 text-white'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            {iv}
                        </button>
                    ))}
                </div>
            </div>

            {error ? (
                <p className="text-sm text-red-500 py-4">{error}</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl border border-slate-200 p-4">
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-sm font-medium text-slate-700">Active Users</span>
                            {usersData && (
                                <span className="text-xs text-slate-400">total: {usersData.total}</span>
                            )}
                        </div>
                        {loading ? (
                            <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
                                Loading...
                            </div>
                        ) : usersData ? (
                            <LineChart labels={usersData.labels} data={usersData.data} color="#f43f5e" />
                        ) : null}
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-4">
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-sm font-medium text-slate-700">Messages</span>
                            {messagesData && (
                                <span className="text-xs text-slate-400">total: {messagesData.total}</span>
                            )}
                        </div>
                        {loading ? (
                            <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
                                Loading...
                            </div>
                        ) : messagesData ? (
                            <LineChart labels={messagesData.labels} data={messagesData.data} color="#6366f1" />
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    );
}
