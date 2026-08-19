import React from 'react';

// Define the type here directly - no import needed
export type StatusType = 
    | 'applied' 
    | 'screening' 
    | 'interview_scheduled' 
    | 'offer' 
    | 'rejected' 
    | 'tech_interview' 
    | 'hr_interview';

interface StatusBadgeProps {
    status: StatusType;
    size?: 'sm' | 'md';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
    const getStatusStyles = (): { bg: string; text: string; label: string } => {
        switch (status) {
            case 'screening':
                return { bg: 'rgba(245, 158, 11, 0.15)', text: '#F59E0B', label: 'Screening' };
            case 'interview_scheduled':
                return { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', label: 'Interview Scheduled' };
            case 'tech_interview':
                return { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6', label: 'Tech Interview' };
            case 'hr_interview':
                return { bg: 'rgba(139, 92, 246, 0.15)', text: '#8B5CF6', label: 'HR Interview' };
            case 'offer':
                return { bg: 'rgba(16, 185, 129, 0.25)', text: '#059669', label: 'Offer' };
            case 'rejected':
                return { bg: 'rgba(239, 68, 68, 0.15)', text: '#EF4444', label: 'Rejected' };
            default:
                return { bg: '#e5e7eb', text: '#6B7280', label: 'Applied' };
        }
    };

    const styles = getStatusStyles();
    const sizeClasses = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-[13px]';

    return (
        <span
            className={`inline-flex items-center rounded-full font-bold tracking-wide ${sizeClasses}`}
            style={{ backgroundColor: styles.bg, color: styles.text }}
        >
            {styles.label}
        </span>
    );
};

export default StatusBadge;