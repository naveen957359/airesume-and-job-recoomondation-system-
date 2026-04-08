import React from 'react';
import JobCard from './JobCard';

const RecommendationList = ({ recommendations }) => {
    if (!recommendations || recommendations.length === 0) {
        return (
            <div className="text-gray-500 italic p-4 text-center border-2 border-dashed rounded-lg bg-gray-50">
                No job recommendations available based on your skills.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {recommendations.map((job, index) => (
                <JobCard key={index} job={job} rank={index + 1} />
            ))}
        </div>
    );
};

export default RecommendationList;
