import React from 'react';
import Navbar from '../components/common/Navbar';
import ProfileCard from '../components/candidate/ProfileCard';
import FitScoreGauge from '../components/candidate/FitScoreGauge';
import UploadZone from '../components/candidate/UploadZone';
import ApplicationTable from '../components/candidate/ApplicationTable';
import { Application } from '../components/candidate/ApplicationTable';

const CandidateDashboard: React.FC = () => {
    const applications: Application[] = [
        {
            id: 1,
            role: 'Frontend Engineer',
            company: 'TechCorp Inc.',
            companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1-lhYZMYJPvdzYVeAQAp3_mYF13WkrhX9zy3sxSbZp0nn139M2Xs3xYVkUo3wWsnsmg7HKhCs6p_RgpSrHa98aReTp-Nw06qGlWoY3x8YrkoWakaFwMlrZFYoPPrvz9B64UeMTs5I6LQYnFRsdkYkBfnv_7gBD0Ctm-dXpzFMGLLfVOZG3UnHgBDDWC7RhEikXYckjlatu8guhAGIPb6jb3PwNhCG98zYo_hkAqYvkt86Lpmibs2a',
            dateApplied: 'Oct 24, 2023',
            status: 'screening',
        },
        {
            id: 2,
            role: 'UX Designer',
            company: 'Innovate LLC',
            companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOfRHvr4ccQZKhUOwulH1JOevKXbKMTquxHjvcyoKyqwBfWkFBJqcnXuBOeFyJJYp9BBMaawc3i8_bDcpZiCHoos-Irkjb0KTAUvRZ6cEj9w-Dye19bdYPL8d7RGFPKMqIayilH-Kmv-lVmHc7_y5Krjb0dtn80wyDQDYM7eYnAKG4DeEqhVGXf0MRTEOu3xD5CYwKrVeWPE1Pd5ri5xU4b3F7MzFRjihKRghE4zmRXnXuI80HZTPr',
            dateApplied: 'Oct 22, 2023',
            status: 'interview_scheduled',
        },
        {
            id: 3,
            role: 'Product Manager',
            company: 'Startup Inc',
            dateApplied: 'Oct 20, 2023',
            status: 'applied',
        },
    ];

    const handleFileUpload = (file: File) => {
        console.log('Uploading file:', file.name);
    };

    return (
        <div className="bg-[#f8f9fb] text-[#191c1e] font-body-md min-h-screen">
            <Navbar activeTab="dashboard" />

            <main className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-lg grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-4 flex flex-col gap-6">
                    <ProfileCard
                        name="Alex Mercer"
                        title="Senior Frontend Engineer"
                        avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuA0jnvcnCFWdKhPCU5zXVHjGwy7x1HeDCpTs32fe2ZNade4OGuK8atrj7PQBeb7RxW3gPI869B2B0cYr_Gqrpmn0_PFCIenoXqD9-xTsj2ylpDMuBjJbA567Vm-tsRxJbwOT4oeJsRLT-aT9BowGrf-Vji4dpxUBLE7k1-fvl_k2zXrSRghm_GO1bZ7KR6boUse-J8wMsiE1rA8UrD4dAdC1BU86pdGCpZm_T61Fe3kqjQ216JIaNqc"
                    />
                    <FitScoreGauge score={72} />
                </div>

                <div className="md:col-span-8 flex flex-col gap-6">
                    <UploadZone onFileUpload={handleFileUpload} />
                    <ApplicationTable applications={applications} />
                </div>
            </main>
        </div>
    );
};

export default CandidateDashboard;