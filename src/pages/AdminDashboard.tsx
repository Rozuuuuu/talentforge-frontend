import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
} from 'recharts';
import { useQuery } from '@tanstack/react-query';
import Navbar from '../components/common/Navbar';
import { fetchAnalytics, AnalyticsData } from '../api/analytics';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];

interface StatCardProps {
    title: string;
    value: number | string;
    icon: string;
    color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
                    <span className="material-symbols-outlined text-white text-2xl">{icon}</span>
                </div>
            </div>
        </div>
    );
};

const AdminDashboard: React.FC = () => {
    const { data: analytics, isLoading, error } = useQuery({
        queryKey: ['analytics'],
        queryFn: fetchAnalytics,
        staleTime: 1000 * 60 * 5,
    });

    if (isLoading) {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading analytics...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center">
                <div className="text-center text-red-600">
                    <p>Error loading analytics</p>
                    <p className="text-sm mt-2">{(error as Error).message}</p>
                </div>
            </div>
        );
    }

    // Fallback data if API returns empty
    const data: AnalyticsData = analytics || {
        total_candidates: 0,
        total_jobs: 0,
        avg_time_to_hire_days: 0,
        offers_sent: 0,
        applications_over_time: [],
        sources: [],
    };

    return (
        <div className="bg-[#f8f9fb] min-h-screen">
            <Navbar activeTab="analytics" />

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
                    <p className="text-gray-500 mt-1">Overview of your recruitment pipeline performance</p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Candidates"
                        value={data.total_candidates}
                        icon="people"
                        color="bg-blue-500"
                    />
                    <StatCard
                        title="Active Jobs"
                        value={data.total_jobs}
                        icon="work"
                        color="bg-green-500"
                    />
                    <StatCard
                        title="Avg Time to Hire"
                        value={`${data.avg_time_to_hire_days} days`}
                        icon="schedule"
                        color="bg-yellow-500"
                    />
                    <StatCard
                        title="Offers Sent"
                        value={data.offers_sent}
                        icon="send"
                        color="bg-purple-500"
                    />
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Applications Over Time */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Applications Over Time
                        </h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={data.applications_over_time}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke="#3B82F6"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Candidate Sources */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Candidate Sources
                        </h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={data.sources}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.sources.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Pipeline Status */}
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 lg:col-span-2">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Pipeline Status
                        </h2>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={[
                                { status: 'Applied', count: Math.floor(data.total_candidates * 0.4) },
                                { status: 'Screening', count: Math.floor(data.total_candidates * 0.25) },
                                { status: 'Tech Interview', count: Math.floor(data.total_candidates * 0.15) },
                                { status: 'HR Interview', count: Math.floor(data.total_candidates * 0.1) },
                                { status: 'Offer', count: Math.floor(data.total_candidates * 0.05) },
                                { status: 'Rejected', count: Math.floor(data.total_candidates * 0.05) },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="status" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="count" fill="#3B82F6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;