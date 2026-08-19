import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell 
} from 'recharts';

// Mock Data for Charts
const barData = [
    { day: 'Mon', applications: 60 },
    { day: 'Tue', applications: 45 },
    { day: 'Wed', applications: 75 },
    { day: 'Thu', applications: 30 },
    { day: 'Fri', applications: 55 },
    { day: 'Sat', applications: 20 },
    { day: 'Sun', applications: 10 },
];

const pieData = [
    { name: 'LinkedIn', value: 45, color: '#00288e' },
    { name: 'Indeed', value: 35, color: '#3755c3' },
    { name: 'Referral', value: 20, color: '#a8b8ff' },
];

// Mock Stats Data (Use state to make it dynamic later)
const statsData = {
    totalCandidates: 1240,
    openJobs: 48,
    timeToHire: 14
};

const Analytics: React.FC = () => {
    const [candidates] = useState(statsData.totalCandidates);

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
            <Navbar activeTab="analytics" />

            <main className="flex-1 flex flex-col h-full overflow-y-auto bg-gray-50">
                <header className="px-6 lg:px-10 py-6 border-b border-gray-200 bg-white flex justify-between items-center sticky top-0 z-30">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Real-time insights across your recruitment pipeline.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
                            <span className="material-symbols-outlined">download</span>
                        </button>
                        <button className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                            Last 30 Days
                        </button>
                    </div>
                </header>

                <div className="p-6 lg:p-10 max-w-7xl mx-auto w-full space-y-8">
                    {/* 1. Top Stats Row */}
                    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Stat Card 1 */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-50 rounded-lg text-blue-700">
                                    <span className="material-symbols-outlined">groups</span>
                                </div>
                                <span className="text-xs font-medium text-green-600 flex items-center bg-green-50 px-2 py-1 rounded-full">+12%</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Total Candidates</p>
                                <h3 className="text-4xl font-bold text-gray-900">{candidates.toLocaleString()}</h3>
                            </div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-gray-100 rounded-lg text-blue-700">
                                    <span className="material-symbols-outlined">work</span>
                                </div>
                                <span className="text-xs font-medium text-yellow-600 flex items-center bg-yellow-50 px-2 py-1 rounded-full">-2%</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Open Jobs</p>
                                <h3 className="text-4xl font-bold text-gray-900">{statsData.openJobs}</h3>
                            </div>
                        </div>
                        {/* Stat Card 3 */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-red-50 rounded-lg text-red-600">
                                    <span className="material-symbols-outlined">timer</span>
                                </div>
                                <span className="text-xs font-medium text-green-600 flex items-center bg-green-50 px-2 py-1 rounded-full">-3 days</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Time-to-Hire Avg</p>
                                <h3 className="text-4xl font-bold text-gray-900">{statsData.timeToHire} <span className="text-xl font-semibold text-gray-500">days</span></h3>
                            </div>
                        </div>
                    </section>

                    {/* 2. Charts Area */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Bar Chart: Applications per Day */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col h-96">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-semibold text-gray-900">Applications per Day</h3>
                                <button className="text-gray-500 hover:text-blue-600 transition-colors">
                                    <span className="material-symbols-outlined">more_vert</span>
                                </button>
                            </div>
                            <div className="flex-1 w-full relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1e2e4" />
                                        <XAxis 
                                            dataKey="day" 
                                            axisLine={false} 
                                            tickLine={false} 
                                            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'Inter' }} 
                                            dy={10}
                                        />
                                        <YAxis 
                                            axisLine={false} 
                                            tickLine={false} 
                                            tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'Inter' }} 
                                        />
                                        <Tooltip 
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                            itemStyle={{ color: '#191c1e', fontFamily: 'Inter', fontSize: '12px' }}
                                            cursor={{ fill: '#f3f4f6' }}
                                        />
                                        <Bar 
                                            dataKey="applications" 
                                            fill="#3755c3" 
                                            radius={[4, 4, 0, 0]} 
                                            barSize={32}
                                            className="hover:fill-blue-800 transition-colors cursor-pointer"
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Donut Chart: Pipeline Source */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col h-96">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-semibold text-gray-900">Pipeline Source</h3>
                                <button className="text-gray-500 hover:text-blue-600 transition-colors">
                                    <span className="material-symbols-outlined">more_vert</span>
                                </button>
                            </div>
                            <div className="flex-1 flex items-center justify-center relative">
                                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                                    <div className="text-center mt-2">
                                        <p className="text-2xl font-bold text-gray-900">{candidates.toLocaleString()}</p>
                                        <p className="text-xs text-gray-500">Total</p>
                                    </div>
                                </div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie 
                                            data={pieData} 
                                            cx="50%" 
                                            cy="50%" 
                                            innerRadius={70} 
                                            outerRadius={90} 
                                            paddingAngle={2} 
                                            dataKey="value"
                                            stroke="#fff"
                                            strokeWidth={2}
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer" />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                            itemStyle={{ color: '#191c1e', fontFamily: 'Inter', fontSize: '12px' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                
                                {/* Custom Legend on the right */}
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
                                    {pieData.map((entry, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full block" style={{ backgroundColor: entry.color }}></span>
                                            <span className="text-sm text-gray-500">{entry.name} ({entry.value}%)</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Analytics;