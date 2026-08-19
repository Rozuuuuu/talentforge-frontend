import apiClient from './client';

export interface AnalyticsData {
    total_candidates: number;
    total_jobs: number;
    avg_time_to_hire_days: number;
    offers_sent: number;
    applications_over_time: { date: string; count: number }[];
    sources: { name: string; value: number }[];
}

export const fetchAnalytics = async (): Promise<AnalyticsData> => {
    const response = await apiClient.get('/analytics');
    return response.data.data;
};