import apiClient from './client';

export interface Candidate {
    id: number;
    full_name: string;
    current_title: string;
    avatar_url: string | null;
    fit_score: number;
    status: 'applied' | 'screening' | 'tech_interview' | 'hr_interview' | 'offer' | 'rejected';
    applied_date: string;
}

export interface KanbanColumn {
    id: string;
    title: string;
    candidates: Candidate[];
}

export const fetchKanbanBoard = async (): Promise<KanbanColumn[]> => {
    const response = await apiClient.get('/kanban');
    return response.data.data;
};

export const updateCandidateStatus = async (candidateId: number, newStatus: string): Promise<Candidate> => {
    const response = await apiClient.patch(`/candidates/${candidateId}/status`, {
        status: newStatus
    });
    return response.data.data;
};