import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Auth from './pages/Auth';
import CandidateDashboard from './pages/CandidateDashboard';
import RecruiterBoard from './pages/RecruiterBoard';
import Analytics from './pages/Analytics';
import Jobs from './pages/Jobs'; // <--- IMPORT THE NEW JOBS PAGE

// Remove the placeholder const JobsPlaceholder = ...

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Auth />} />
                <Route path="/login" element={<Auth />} />
                <Route path="/dashboard" element={<div className="p-10 text-gray-500">Dashboard page coming soon.</div>} />
                <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
                <Route path="/recruiter/board" element={<RecruiterBoard />} />
                <Route path="/jobs" element={<Jobs />} /> {/* <--- REPLACE THE PLACEHOLDER WITH THIS */}
                <Route path="/analytics" element={<Analytics />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;