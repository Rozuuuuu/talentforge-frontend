import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Candidate } from '../../types/kanban';

interface CandidateCardProps {
    candidate: Candidate;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: candidate.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const getFitColor = (score: number) => {
        if (score >= 70) return 'bg-green-100 text-green-700 border-green-200';
        if (score >= 50) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        return 'bg-red-100 text-red-700 border-red-200';
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMenuAction = (action: string) => {
        console.log(`[Action] ${action} on ${candidate.name}`);
        setIsMenuOpen(false);
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={`bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-grab group ${
                isDragging ? 'z-50' : ''
            }`}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center text-base font-bold">
                        {candidate.initials}
                    </div>
                    <div>
                        <h3 className="text-[15px] font-bold text-gray-900 leading-tight">
                            {candidate.name}
                        </h3>
                        <p className="text-[13px] text-gray-500 mt-0.5 leading-tight">
                            {candidate.title}
                        </p>
                    </div>
                </div>
                
                {/* Dropdown Menu Wrapper */}
                <div 
                    className="relative z-10" 
                    ref={menuRef}
                    onPointerDown={(e) => e.stopPropagation()} // Prevents accidental card drag
                >
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`text-gray-400 hover:text-gray-600 transition-opacity ${isMenuOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                        <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 top-8 w-36 bg-white rounded-lg shadow-xl border border-gray-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                            <button 
                                onClick={() => handleMenuAction('View Profile')}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                            >
                                <span className="material-symbols-outlined text-[16px] text-gray-400">person</span>
                                View Profile
                            </button>
                            <button 
                                onClick={() => handleMenuAction('Edit')}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                            >
                                <span className="material-symbols-outlined text-[16px] text-gray-400">edit</span>
                                Edit
                            </button>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button 
                                onClick={() => handleMenuAction('Reject')}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                            >
                                <span className="material-symbols-outlined text-[16px]">block</span>
                                Reject
                            </button>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500 font-medium">
                    {candidate.appliedDate || 'Applied recently'}
                </span>
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getFitColor(candidate.fitScore)}`}>
                    {candidate.fitScore}% Fit
                </span>
            </div>
        </div>
    );
};

export default CandidateCard;