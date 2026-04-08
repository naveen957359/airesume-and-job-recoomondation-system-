import React from 'react';
import { Briefcase, Building2, CheckCircle, XCircle } from 'lucide-react';

const JobCard = ({ job, rank }) => {
    // Generate color based on match score
    const getScoreColor = (score) => {
        if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
        if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-red-600 bg-red-50 border-red-200';
    };

    const getProgressBarColor = (score) => {
        if (score >= 80) return 'bg-green-500';
        if (score >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    return (
        <div className="bg-white rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
                <div className="flex justify-between items-start">
                    <div className="flex items-start max-w-2xl">
                        <div className="flex-shrink-0 mt-1">
                            <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 font-bold text-lg">
                                #{rank}
                            </span>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-xl font-bold text-gray-900 flex items-center">
                                <Briefcase className="h-5 w-5 mr-2 text-gray-400" />
                                {job.jobTitle}
                            </h3>
                            <p className="mt-1 text-md text-gray-600 flex items-center">
                                <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                                {job.company}
                                {job.source && (
                                    <span className="ml-3 px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase rounded-md border border-indigo-200">
                                        {job.source}
                                    </span>
                                )}
                            </p>
                            <p className="text-xs text-gray-400 mt-1 flex items-center italic">
                                {job.location || 'Location and Source Verified'}
                            </p>
                        </div>
                    </div>
                    
                    <div className={`px-4 py-2 rounded-lg border flex flex-col items-center justify-center ${getScoreColor(job.matchScore)} min-w-[100px]`}>
                        <span className="text-2xl font-black">{job.matchScore}%</span>
                        <span className="text-xs uppercase font-bold tracking-wider opacity-80">Match</span>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 font-semibold mb-1 block">Skill Match Progress</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                            className={`h-2.5 rounded-full ${getProgressBarColor(job.matchScore)} transition-all duration-1000 ease-in-out`} 
                            style={{ width: `${job.matchScore}%` }}
                        ></div>
                    </div>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Matching Skills */}
                    <div className="bg-green-50/50 p-4 rounded-lg border border-green-100">
                        <h4 className="text-sm font-bold text-green-800 flex items-center mb-3 border-b border-green-200 pb-2">
                            <CheckCircle className="h-4 w-4 mr-1.5 text-green-600" />
                            Matching Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {job.matchingSkills && job.matchingSkills.length > 0 ? (
                                job.matchingSkills.map((skill, i) => (
                                    <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-green-700 border border-green-200 shadow-sm">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-gray-500 italic">None found</span>
                            )}
                        </div>
                    </div>

                    {/* Missing Skills */}
                    <div className="bg-red-50/50 p-4 rounded-lg border border-red-100">
                        <h4 className="text-sm font-bold text-red-800 flex items-center mb-3 border-b border-red-200 pb-2">
                            <XCircle className="h-4 w-4 mr-1.5 text-red-600" />
                            Missing Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {job.missingSkills && job.missingSkills.length > 0 ? (
                                job.missingSkills.map((skill, i) => (
                                    <span key={i} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-white text-red-700 border border-red-200 shadow-sm">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-gray-500 italic">None</span>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default JobCard;
