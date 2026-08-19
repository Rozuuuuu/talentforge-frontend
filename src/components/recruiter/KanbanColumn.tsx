import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import CandidateCard from './CandidateCard';
import { Column } from '../../types/kanban';

interface KanbanColumnProps {
    column: Column;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ column }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: column.id,
    });

    return (
        <div className="h-full bg-white rounded-xl p-4 flex flex-col border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4 px-1">
                <h2 className="text-[14px] font-semibold text-gray-800 flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${column.color}`}></div>
                    {column.title}
                </h2>
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full">
                    {column.candidates.length}
                </span>
            </div>
            <div
                ref={setNodeRef}
                className={`flex-1 overflow-y-auto space-y-3 p-1 transition-colors rounded-lg ${
                    isOver ? 'bg-gray-50' : ''
                }`}
            >
                <SortableContext
                    items={column.candidates.map(c => c.id)}
                    strategy={verticalListSortingStrategy}
                >
                    {column.candidates.length === 0 ? (
                        <div className="h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400">
                            <span className="material-symbols-outlined text-[24px] mb-1">drag_indicator</span>
                            <span className="text-xs">Drop candidates here</span>
                        </div>
                    ) : (
                        column.candidates.map((candidate) => (
                            <CandidateCard key={candidate.id} candidate={candidate} />
                        ))
                    )}
                </SortableContext>
            </div>
        </div>
    );
};

export default KanbanColumn;