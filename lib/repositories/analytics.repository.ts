import { fetchWithAuth } from '@/lib/api';

export interface AnalyticsData {
    labels: string[];
    data: number[];
    total: number;
}

export async function getUsersAnalytics(start: string, end: string, interval: string): Promise<AnalyticsData> {
    return fetchWithAuth<AnalyticsData>(`/users/analytics?start=${start}&end=${end}&interval=${interval}`);
}

export async function getMessagesAnalytics(start: string, end: string, interval: string): Promise<AnalyticsData> {
    return fetchWithAuth<AnalyticsData>(`/messages/analytics?start=${start}&end=${end}&interval=${interval}`);
}
