import React from 'react';

interface ProfileCardProps {
    name: string;
    title: string;
    avatarUrl: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, title, avatarUrl }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c4c5d5]/30 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-[#edeef0]">
                <img alt={`${name} Profile`} className="w-full h-full object-cover" src={avatarUrl} />
            </div>
            <h1 className="text-[20px] leading-[28px] font-semibold text-[#191c1e] mb-1">{name}</h1>
            <p className="text-[14px] leading-[20px] text-[#444653] mb-6">{title}</p>
            <div className="flex gap-2 w-full">
                <button className="flex-1 bg-[#edeef0] hover:bg-[#e1e2e4] text-[#191c1e] font-label-sm text-[12px] leading-[16px] font-medium py-2 rounded-lg transition-colors">
                    Edit Profile
                </button>
                <button className="flex-1 bg-primary text-white font-label-sm text-[12px] leading-[16px] font-medium py-2 rounded-lg hover:opacity-90 transition-opacity">
                    Share Profile
                </button>
            </div>
        </div>
    );
};

export default ProfileCard;