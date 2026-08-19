import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavbarProps {
    activeTab?: string;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab }) => {
    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0 h-[64px]">
            {/* Left: Logo & Links */}
            <div className="flex items-center gap-8">
                <span className="text-xl font-bold text-gray-900 tracking-tight">TalentForge</span>
                <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? "text-blue-600 border-b-2 border-blue-600 pb-[22px]" : "text-gray-600 hover:text-gray-900 pb-[22px]"}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/recruiter/board" className={({ isActive }) => isActive ? "text-blue-600 border-b-2 border-blue-600 pb-[22px]" : "text-gray-600 hover:text-gray-900 pb-[22px]"}>
                        Candidates
                    </NavLink>
                    <NavLink to="/jobs" className={({ isActive }) => isActive ? "text-blue-600 border-b-2 border-blue-600 pb-[22px]" : "text-gray-600 hover:text-gray-900 pb-[22px]"}>
                        Jobs
                    </NavLink>
                    <NavLink to="/analytics" className={({ isActive }) => isActive ? "text-blue-600 border-b-2 border-blue-600 pb-[22px]" : "text-gray-600 hover:text-gray-900 pb-[22px]"}>
                        Analytics
                    </NavLink>
                </div>
            </div>
            {/* Right: Actions & Profile (kept exactly as you had it) */}
            <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-500">
                    <span className="material-symbols-outlined text-gray-500 text-[20px] mr-2">search</span>
                    <input type="text" placeholder="Search candidates..." className="bg-transparent outline-none text-sm w-48 text-gray-700 placeholder-gray-400" />
                </div>
                <button className="flex items-center gap-1.5 bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                    Create New Job
                </button>
                <button className="text-gray-500 hover:text-gray-700">
                    <span className="material-symbols-outlined text-[24px]">notifications</span>
                </button>
                <button className="text-gray-500 hover:text-gray-700">
                    <span className="material-symbols-outlined text-[24px]">settings</span>
                </button>
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-xs border border-indigo-200 cursor-pointer">
                    EM
                </div>
            </div>
        </nav>
    );
};

export default Navbar;