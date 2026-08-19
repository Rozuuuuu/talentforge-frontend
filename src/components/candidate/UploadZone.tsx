import React, { useState } from 'react';

interface UploadZoneProps {
    onFileUpload?: (file: File) => void;
}

const UploadZone: React.FC<UploadZoneProps> = ({ onFileUpload }) => {
    const [dragActive, setDragActive] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        const files = e.dataTransfer.files;
        if (files.length > 0 && onFileUpload) {
            onFileUpload(files[0]);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#c4c5d5]/30 flex flex-col h-64">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-[20px] leading-[28px] font-semibold text-[#191c1e]">Upload Resume</h2>
                <span className="text-[12px] leading-[16px] font-medium text-primary cursor-pointer hover:underline">
                    View current resume
                </span>
            </div>
            <div
                className={`flex-1 border-2 border-dashed border-[#c4c5d5] rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200 ${
                    dragActive ? 'border-primary bg-[#dde1ff]/20' : 'hover:border-primary hover:bg-[#dde1ff]/20'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('resume-upload')?.click()}
            >
                <div className="w-12 h-12 rounded-full bg-[#dde1ff] flex items-center justify-center text-primary mb-2">
                    <span className="material-symbols-outlined text-[28px]">upload_file</span>
                </div>
                <p className="text-[16px] leading-[24px] text-[#191c1e] font-medium">Drag and drop your resume here</p>
                <p className="text-[14px] leading-[20px] text-[#444653]">
                    or <span className="text-primary font-medium hover:underline">browse files</span> from your computer
                </p>
                <input
                    id="resume-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf,.docx,.txt"
                    onChange={(e) => {
                        if (e.target.files && e.target.files[0] && onFileUpload) {
                            onFileUpload(e.target.files[0]);
                        }
                    }}
                />
            </div>
        </div>
    );
};

export default UploadZone;