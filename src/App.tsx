import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Auth from './pages/Auth';
import CandidateDashboard from './pages/CandidateDashboard';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Auth />} />
                <Route path="/login" element={<Auth />} />
                <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;