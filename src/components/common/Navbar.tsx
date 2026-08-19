import React from 'react';

interface NavbarProps {
    activeTab?: 'dashboard' | 'jobs' | 'candidates' | 'analytics';
}

const Navbar: React.FC<NavbarProps> = ({ activeTab = 'dashboard' }) => {
    return (
        <nav className="flex justify-between items-center w-full px-margin-desktop h-16 sticky top-0 z-50 shadow-sm bg-surface-container-lowest">
            <div className="flex items-center gap-xl">
                <div className="text-[20px] leading-[28px] font-bold text-primary">
                    TalentForge
                </div>
            </div>

            <div className="flex items-center gap-md">
                <button className="hidden md:flex items-center justify-center bg-[#1e40af] text-white font-label-md text-[14px] leading-[20px] font-semibold px-6 py-2 rounded-full hover:opacity-90 transition-opacity shadow-sm">
                    Create New Job
                </button>
                <button className="p-2 text-[#444653] hover:text-primary transition-colors rounded-full hover:bg-[#e1e2e4]">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="p-2 text-[#444653] hover:text-primary transition-colors rounded-full hover:bg-[#e1e2e4]">
                    <span className="material-symbols-outlined">settings</span>
                </button>
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#c4c5d5] cursor-pointer ml-2">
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