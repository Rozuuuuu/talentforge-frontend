import React from 'react';

const Test: React.FC = () => {
    return (
        <div className="min-h-screen bg-blue-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold text-blue-600">Tailwind is Working!</h1>
                <p className="text-gray-600 mt-2">If you see this styled box, Tailwind is working correctly.</p>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Click Me
                </button>
            </div>
        </div>
    );
};

export default Test;