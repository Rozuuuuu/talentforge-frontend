import React, { useState } from 'react';
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    closestCorners,
} from '@dnd-kit/core';
import Navbar from '../components/common/Navbar';
import KanbanColumn from '../components/recruiter/KanbanColumn';
import CandidateCard from '../components/recruiter/CandidateCard';
import { Column, Candidate } from '../types/kanban';
import axios from 'axios';

// Configure Axios to accept cookies (Required for Laravel Sanctum with HTTP-only cookies)
axios.defaults.withCredentials = true;
// If you use the Vite proxy below, you don't need a baseURL. If not, set to your Laravel URL.
// axios.defaults.baseURL = 'http://localhost:8000'; 

// ============================================================
// API CALL: Laravel Sanctum integration
// ============================================================
const updateCandidateStatus = async (candidateId: string, newStatus: string) => {
    try {
        // STEP 1: Fetch CSRF cookie from Laravel (Required BEFORE any POST/PATCH/DELETE)
        await axios.get('/sanctum/csrf-cookie');

        // STEP 2: Make the actual API request
        const response = await axios.patch(`/api/v1/candidates/${candidateId}/status`, {
            status: newStatus
        });

        return response.data;
    } catch (error: any) {
        // Extract the error message from Laravel's standard error response shape
        const message = error.response?.data?.message || error.message || "Failed to update candidate status.";
        throw new Error(message);
    }
};

const RecruiterBoard: React.FC = () => {
    const [columns, setColumns] = useState<Column[]>([
        {
            id: 'applied',
            title: 'Applied',
            color: 'bg-gray-700',
            candidates: [
                {
                    id: '1',
                    name: 'John Doe',
                    title: 'React Developer',
                    initials: 'JD',
                    fitScore: 85,
                    appliedDate: 'Applied 2d ago',
                    status: 'applied',
                    fitColor: 'high',
                },
                {
                    id: '2',
                    name: 'Alice Smith',
                    title: 'UI Engineer',
                    initials: 'AS',
                    fitScore: 62,
                    appliedDate: 'Applied 3d ago',
                    status: 'applied',
                    fitColor: 'medium',
                },
            ],
        },
        {
            id: 'screening',
            title: 'Screening',
            color: 'bg-yellow-500',
            candidates: [
                {
                    id: '3',
                    name: 'Bob Johnson',
                    title: 'Frontend Architect',
                    initials: 'BJ',
                    fitScore: 92,
                    appliedDate: 'Today, 2:00 PM',
                    status: 'screening',
                    fitColor: 'high',
                },
            ],
        },
        {
            id: 'tech_interview',
            title: 'Technical Interview',
            color: 'bg-orange-500',
            candidates: [
                {
                    id: '4',
                    name: 'Carol Williams',
                    title: 'Senior Dev',
                    initials: 'CW',
                    fitScore: 35,
                    appliedDate: 'Awaiting Feedback',
                    status: 'tech_interview',
                    fitColor: 'low',
                },
            ],
        },
        {
            id: 'hr_interview',
            title: 'HR Interview',
            color: 'bg-blue-500',
            candidates: [],
        },
        {
            id: 'offer',
            title: 'Offer',
            color: 'bg-green-500',
            candidates: [
                {
                    id: '5',
                    name: 'Eva Martinez',
                    title: 'Lead Engineer',
                    initials: 'EM',
                    fitScore: 98,
                    appliedDate: 'Accepted',
                    status: 'offer',
                    fitColor: 'high',
                },
            ],
        },
    ]);

    const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const activeData = active.data.current;
        if (activeData) {
            setActiveCandidate(activeData.candidate);
        }
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setError(null);

        if (!over) {
            setActiveCandidate(null);
            return;
        }

        const activeColumnId = columns.find((col) =>
            col.candidates.some((c) => c.id === active.id)
        )?.id;

        const overColumnId = over.id as string;
        const isOverColumn = columns.some((col) => col.id === overColumnId);

        let targetColumnId = overColumnId;
        if (!isOverColumn) {
            const overColumn = columns.find((col) =>
                col.candidates.some((c) => c.id === over.id)
            );
            if (overColumn) {
                targetColumnId = overColumn.id;
            }
        }

        if (!activeColumnId || !targetColumnId || activeColumnId === targetColumnId) {
            setActiveCandidate(null);
            return;
        }

        const activeColumn = columns.find((col) => col.id === activeColumnId);
        const candidateIndex = activeColumn?.candidates.findIndex(
            (c) => c.id === active.id
        );

        if (candidateIndex === undefined || candidateIndex === -1 || !activeColumn) {
            setActiveCandidate(null);
            return;
        }

        // Save a backup for optimistic rollback
        const backupColumns = JSON.parse(JSON.stringify(columns));
        
        // Optimistic UI Update (Move card immediately)
        const [movedCandidate] = activeColumn.candidates.splice(candidateIndex, 1);
        const targetColumn = columns.find((col) => col.id === targetColumnId);
        if (targetColumn) {
            movedCandidate.status = targetColumnId as Candidate['status'];
            targetColumn.candidates.push(movedCandidate);
        }
        
        setColumns([...columns]);
        setActiveCandidate(null);
        setIsUpdating(true);

        // Call the REAL Laravel API here
        try {
            await updateCandidateStatus(movedCandidate.id, movedCandidate.status);
        } catch (err: any) {
            // Failure: Rollback UI and show error
            setColumns(backupColumns);
            setError(err.message || "Failed to update candidate status.");
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
            <Navbar activeTab="candidates" />

            <main className="flex-1 flex flex-col p-6 lg:p-10 lg:px-12 max-w-[1600px] w-full mx-auto relative">
                {/* Global Loading & Error Indicators */}
                <div className="absolute top-4 right-10 z-50 flex flex-col items-end gap-2">
                    {isUpdating && (
                        <div className="bg-blue-600 text-white text-xs font-medium px-4 py-1.5 rounded-full shadow-md animate-pulse flex items-center gap-2">
                            <div className="w-2.5 h-2.5 bg-white/50 rounded-full animate-spin border-2 border-white border-t-transparent"></div>
                            Saving changes...
                        </div>
                    )}
                    {error && (
                        <div className="bg-red-50 text-red-700 text-xs font-medium px-4 py-2 border border-red-200 rounded-lg shadow-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-[16px]">error</span>
                            {error}
                        </div>
                    )}
                </div>

                <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0">
                    <div>
                        <h1 className="text-[26px] font-bold text-gray-900">
                            Senior Frontend Developer
                        </h1>
                        <p className="text-[15px] text-gray-500 mt-1">
                            San Francisco, CA • Full-time • 45 Candidates Active
                        </p>
                    </div>
                    <div className="flex gap-2 self-end sm:self-auto">
                        <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 bg-white rounded-lg text-[14px] font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">filter_list</span>
                            Filter
                        </button>
                        <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 bg-white rounded-lg text-[14px] font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">sort</span>
                            Sort
                        </button>
                    </div>
                </header>

                <DndContext
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex-1 overflow-x-auto flex gap-6 lg:gap-8 pb-4 w-full">
                        {columns.map((column) => (
                            <div key={column.id} className="min-w-[300px] w-[300px] lg:w-[340px] flex-shrink-0 h-full">
                                <KanbanColumn column={column} />
                            </div>
                        ))}
                    </div>

                    <DragOverlay>
                        {activeCandidate ? (
                            <div className="bg-white rounded-lg shadow-lg cursor-grabbing w-[340px]">
                                <CandidateCard candidate={activeCandidate} />
                            </div>
                        ) : null}
                    </DragOverlay>
                </DndContext>
            </main>
        </div>
    );
};

export default RecruiterBoard;