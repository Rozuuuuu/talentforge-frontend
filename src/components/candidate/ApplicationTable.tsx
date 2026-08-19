import React from 'react';
import ApplicationRow from './ApplicationRow';
import { StatusType } from '../common/StatusBadge';

export interface Application {
    id: number;
    role: string;
    company: string;
    companyLogo?: string;
    dateApplied: string;
    status: StatusType;
}

interface ApplicationTableProps {
    applications: Application[];
}

const ApplicationTable: React.FC<ApplicationTableProps> = ({ applications }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-[#c4c5d5]/30 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-[#edeef0] flex justify-between items-center">
                <h2 className="text-[20px] leading-[28px] font-semibold text-[#191c1e]">Recent Job Applications</h2>
                <button className="text-[12px] leading-[16px] font-medium text-primary hover:underline flex items-center gap-1">
                    View All
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#f3f4f6] text-[#444653] border-b border-[#edeef0]">
                            <th className="px-6 py-4 text-[12px] leading-[16px] font-medium uppercase tracking-wider">
                                Role &amp; Company
                            </th>
                            <th className="px-6 py-4 text-[12px] leading-[16px] font-medium uppercase tracking-wider">
                                Date Applied
                            </th>
                            <th className="px-6 py-4 text-[12px] leading-[16px] font-medium uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-4 text-[12px] leading-[16px] font-medium uppercase tracking-wider text-right">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#edeef0]">
                        {applications.map((app) => (
                            <ApplicationRow
                                key={app.id}
                                role={app.role}
                                company={app.company}
                                companyLogo={app.companyLogo}
                                dateApplied={app.dateApplied}
                                status={app.status}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApplicationTable;