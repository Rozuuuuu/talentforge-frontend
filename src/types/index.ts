export type StatusType = 
    | 'applied' 
    | 'screening' 
    | 'interview_scheduled' 
    | 'offer' 
    | 'rejected' 
    | 'tech_interview' 
    | 'hr_interview';

export interface Application {
    id: number;
    role: string;
    company: string;
    companyLogo?: string;
    dateApplied: string;
    status: StatusType;
}