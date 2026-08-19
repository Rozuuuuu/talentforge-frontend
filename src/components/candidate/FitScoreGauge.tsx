import React from 'react';

interface FitScoreGaugeProps {
    score: number;
}

const FitScoreGauge: React.FC<FitScoreGaugeProps> = ({ score }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const progress = (score / 100) * circumference;

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c4c5d5]/30">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-[14px] leading-[20px] font-semibold text-[#191c1e]">Fit Score Gauge</h2>
                <span className="material-symbols-outlined text-[#444653] text-[20px]">info</span>
            </div>
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                        className="text-[#edeef0]"
                        cx="50"
                        cy="50"
                        fill="transparent"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                    />
                    <circle
                        className="text-primary transition-all duration-1000 ease-out"
                        cx="50"
                        cy="50"
                        fill="transparent"
                        r={radius}
                        stroke="currentColor"
                        strokeDasharray={`${progress} ${circumference}`}
                        strokeDashoffset="0"
                        strokeWidth="8"
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[36px] leading-[44px] font-bold text-primary">
                        {score}
                        <span className="text-[20px] leading-[28px] font-semibold">%</span>
                    </span>
                    <span className="text-[12px] leading-[16px] font-medium text-[#444653] mt-1">
                        Strong Match
                    </span>
                </div>
            </div>
        </div>
    );
};

export default FitScoreGauge;