import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';

// Mock job data
const initialJobs = [
    { id: '1', title: 'Senior Frontend Developer', department: 'Engineering', location: 'San Francisco, CA', applicants: 45, status: 'Active' },
    { id: '2', title: 'UX Designer', department: 'Design', location: 'Remote', applicants: 28, status: 'Active' },
    { id: '3', title: 'Backend Engineer (Node.js)', department: 'Engineering', location: 'New York, NY', applicants: 34, status: 'Active' },
    { id: '4', title: 'Product Manager', department: 'Product', location: 'Hybrid (SF)', applicants: 19, status: 'Paused' },
    { id: '5', title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', applicants: 12, status: 'Filled' },
    { id: '6', title: 'Data Analyst', department: 'Data Science', location: 'San Francisco, CA', applicants: 56, status: 'Active' },
];

const Jobs: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [jobs] = useState(initialJobs);

    // Filter jobs based on search term
    const filteredJobs = jobs.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper to style status badges
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Active':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'Paused':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Filled':
                return 'bg-gray-100 text-gray-600 border-gray-200';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
            <Navbar activeTab="jobs" />

            <main className="flex-1 flex flex-col p-6 lg:p-10 lg:px-12 max-w-[1600px] w-full mx-auto">
                {/* Header & Actions */}
                <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0">
                    <div>
                        <h1 className="text-[26px] font-bold text-gray-900">Job Openings</h1>
                        <p className="text-[15px] text-gray-500 mt-1">Manage your active job listings and track applicants.</p>
                    </div>
                    <button className="flex items-center gap-1.5 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        Create New Job
                    </button>
                </header>

                {/* Search & Filter Bar */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex-1 flex items-center gap-2 w-full sm:w-auto">
                        <span className="material-symbols-outlined text-gray-400">search</span>
                        <input 
                            type="text" 
                            placeholder="Search by title, department, or location..." 
                            className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400 bg-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                        <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 bg-white rounded-lg text-[14px] font-medium text-gray-600 hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center">
                            <span className="material-symbols-outlined text-[18px]">filter_list</span>
                            Filter
                        </button>
                    </div>
                </div>

                {/* Jobs Table */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex-1 flex flex-col">
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left text-sm text-gray-600">
                            <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                                <tr>
                                    <th className="px-6 py-4">Job Title</th>
                                    <th className="px-6 py-4 hidden md:table-cell">Department</th>
                                    <th className="px-6 py-4 hidden lg:table-cell">Location</th>
                                    <th className="px-6 py-4 hidden sm:table-cell">Applicants</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredJobs.length > 0 ? (
                                    filteredJobs.map((job) => (
                                        <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">
                                                {job.title}
                                            </td>
                                            <td className="px-6 py-4 hidden md:table-cell text-gray-500">
                                                {job.department}
                                            </td>
                                            <td className="px-6 py-4 hidden lg:table-cell text-gray-500">
                                                {job.location}
                                            </td>
                                            <td className="px-6 py-4 hidden sm:table-cell font-medium text-gray-900">
                                                {job.applicants}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadge(job.status)}`}>
                                                    {job.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right flex items-center justify-end gap-1">
                                                <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                                                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                                                </button>
                                                <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                </button>
                                                <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                            <span className="material-symbols-outlined text-4xl text-gray-300 mb-2 block">work_off</span>
                                            No jobs found matching your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Simple Pagination footer placeholder */}
                    <div className="border-t border-gray-200 p-4 flex justify-between items-center text-xs text-gray-500 bg-gray-50">
                        <span>Showing {filteredJobs.length} of {jobs.length} jobs</span>
                        <div className="flex gap-2">
                            <button className="px-3 py-1 border border-gray-300 rounded bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                            <button className="px-3 py-1 border border-gray-300 rounded bg-white text-gray-600 hover:bg-gray-50">Next</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Jobs;