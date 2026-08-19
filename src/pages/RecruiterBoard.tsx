import React from 'react';
import { DndContext, DragEndEvent, closestCorners } from '@dnd-kit/core';
import Navbar from '../components/common/Navbar';
import KanbanColumn from '../components/recruiter/KanbanColumn';
import { useKanban } from '../hooks/useKanban';

const RecruiterBoard: React.FC = () => {
    const { columns, isLoading, error, moveCandidate, isUpdating } = useKanban();

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) return;

        // Find which column the candidate is in and where it's dropped
        const activeId = active.id as string;
        const overId = over.id as string;

        // Check if over is a column or a candidate
        const isOverColumn = columns?.some(col => col.id === overId);
        let targetColumnId = overId;

        if (!isOverColumn) {
            // If dropped on a candidate, find that candidate's column
            const overColumn = columns?.find(col =>
                col.candidates.some(c => String(c.id) === overId)
            );
            if (overColumn) {
                targetColumnId = overColumn.id;
            } else {
                return;
            }
        }

        // Find which column the active candidate is in
        const activeColumn = columns?.find(col =>
            col.candidates.some(c => String(c.id) === activeId)
        );

        if (!activeColumn) return;
        if (activeColumn.id === targetColumnId) return; // Same column

        // Move candidate
        moveCandidate(Number(activeId), targetColumnId);
    };

    if (isLoading) {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading candidates...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center">
                <div className="text-center text-red-600">
                    <p>Error loading kanban board</p>
                    <p className="text-sm mt-2">{(error as Error).message}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-100 min-h-screen flex flex-col">
            <Navbar activeTab="candidates" />

            <main className="flex-1 flex flex-col p-6 overflow-hidden h-[calc(100vh-64px)]">
                <header className="mb-6 flex justify-between items-end flex-shrink-0">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Senior Frontend Developer</h1>
                        <p className="text-gray-600 mt-1">San Francisco, CA • Full-time • {columns?.reduce((acc, col) => acc + col.candidates.length, 0)} Candidates Active</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">filter_list</span>
                            Filter
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">sort</span>
                            Sort
                        </button>
                    </div>
                </header>

                <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
                    <div className="flex-1 overflow-x-auto flex gap-6 pb-4">
                        {columns?.map((column) => (
                            <KanbanColumn key={column.id} column={column} />
                        ))}
                    </div>
                </DndContext>

                {isUpdating && (
                    <div className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
                        Updating...
                    </div>
                )}
            </main>
        </div>
    );
};

export default RecruiterBoard;