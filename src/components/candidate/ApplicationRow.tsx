import React from 'react';
import StatusBadge, { StatusType } from '../common/StatusBadge';

interface ApplicationRowProps {
    role: string;
    company: string;
    companyLogo?: string;
    dateApplied: string;
    status: StatusType;
}

const ApplicationRow: React.FC<ApplicationRowProps> = ({
    role,
    company,
    companyLogo,
    dateApplied,
    status,
}) => {
    return (
        <tr className="hover:bg-[#f3f4f6] transition-colors group">
            <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-[#edeef0] flex items-center justify-center overflow-hidden border border-[#c4c5d5]/20">
                        {companyLogo ? (
                            <img alt={`${company} Logo`} className="w-full h-full object-cover" src={companyLogo} />
                        ) : (
                            <span className="material-symbols-outlined text-[20px] text-[#444653]">business</span>
                        )}
                    </div>
                    <div>
                        <p className="text-[14px] leading-[20px] font-semibold text-[#191c1e] group-hover:text-primary transition-colors cursor-pointer">
                            {role}
                        </p>
                        <p className="text-[14px] leading-[20px] text-[#444653]">{company}</p>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 text-[14px] leading-[20px] text-[#444653]">{dateApplied}</td>
            <td className="px-6 py-4">
                <StatusBadge status={status} />
            </td>
            <td className="px-6 py-4 text-right">
                <button className="text-[#444653] hover:text-primary p-2 rounded-full hover:bg-[#edeef0] transition-colors">
                    <span className="material-symbols-outlined text-[20px]">more_vert</span>
                </button>
            </td>
        </tr>
    );
};

export default ApplicationRow;