import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md">
                <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-2">Page Not Found</p>
                <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
                <Link
                    to="/"
                    className="inline-block bg-[#00288e] text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;