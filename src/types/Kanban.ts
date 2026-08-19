export interface Candidate {
    id: string;
    name: string;
    title: string;
    initials: string;
    fitScore: number;
    appliedDate?: string;
    interviewDate?: string;
    status: 'applied' | 'screening' | 'tech_interview' | 'hr_interview' | 'offer';
    fitColor: 'high' | 'medium' | 'low';
}

export interface Column {
    id: string;
    title: string;
    color: string;
    candidates: Candidate[];
}