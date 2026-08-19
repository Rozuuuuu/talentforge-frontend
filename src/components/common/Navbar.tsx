import React from 'react';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
    activeTab?: 'dashboard' | 'jobs' | 'candidates' | 'analytics';
}

const Navbar: React.FC<NavbarProps> = ({ activeTab = 'dashboard' }) => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        window.location.href = '/login';
    };

    return (
        <nav className="flex justify-between items-center w-full px-6 h-16 sticky top-0 z-50 shadow-sm bg-white">
            <div className="flex items-center gap-8">
                <div className="text-xl font-bold text-[#00288e]">
                    TalentForge
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="hidden md:flex items-center justify-center bg-[#1e40af] text-white text-sm font-semibold px-6 py-2 rounded-full hover:opacity-90 transition-opacity shadow-sm">
                    Create New Job
                </button>
                <button className="p-2 text-[#444653] hover:text-[#00288e] transition-colors rounded-full hover:bg-gray-100">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="p-2 text-[#444653] hover:text-[#00288e] transition-colors rounded-full hover:bg-gray-100">
                    <span className="material-symbols-outlined">settings</span>
                </button>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 hidden sm:block">{user?.name}</span>
                    <button
                        onClick={handleLogout}
                        className="text-sm text-red-600 hover:text-red-800 transition-colors hidden sm:block"
                    >
                        Logout
                    </button>
                </div>
                <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-300 cursor-pointer">
                    <img
                        alt="User Profile"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtglfUwV5vo82JpIV7E4QfrgnJjhCEmURbh4IEFnrYJuZ_feotwwxc4oVGG4Q6fvlSqhvnn0X7G4s-HfIAq9ezv9V8i2Uf5amjh8JlMGzRyPUWvTacmuoWDyJboGAcoQPBchMOcsjJ04a24YkRmRMXsqTiP21s15mDKMnJgupXopkqW10nLcjy9cedFNQy-M1qPq7WkBHDts0GVUzSrWrqc8yW0zD2p-udjmihF502s6_1UR9Ay2Vt"
                    />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;