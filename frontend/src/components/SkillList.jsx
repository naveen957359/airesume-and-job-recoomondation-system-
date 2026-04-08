import React from 'react';

const SkillList = ({ skills }) => {
    if (!skills || skills.length === 0) {
        return (
            <div className="text-gray-500 italic p-4 text-center border-2 border-dashed rounded-lg bg-gray-50">
                No skills extracted yet. Please upload a resume to extract skills.
            </div>
        );
    }

    // Mapping colors to skill names or randomizing them
    const skillColors = [
        "bg-blue-100 text-blue-800 border-blue-200",
        "bg-green-100 text-green-800 border-green-200",
        "bg-yellow-100 text-yellow-800 border-yellow-200",
        "bg-red-100 text-red-800 border-red-200",
        "bg-purple-100 text-purple-800 border-purple-200",
        "bg-indigo-100 text-indigo-800 border-indigo-200",
        "bg-pink-100 text-pink-800 border-pink-200",
        "bg-teal-100 text-teal-800 border-teal-200"
    ];

    const getColor = (index) => skillColors[index % skillColors.length];

    return (
        <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
                <span 
                    key={index}
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border shadow-sm ${getColor(index)} hover:shadow-md transition`}
                >
                    {skill}
                </span>
            ))}
        </div>
    );
};

export default SkillList;
