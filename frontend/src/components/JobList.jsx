import React, { useState } from "react";
import { fetchJobs } from "../services/api";
import { Search, MapPin, Briefcase, ExternalLink, IndianRupee, Sparkles, Globe, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const JobList = () => {
    const [jobs, setJobs] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const res = await fetchJobs(keyword, location);
            setJobs(res.data);
            if (res.data.length === 0) {
              setError("No live opportunities found for this specific query.");
            }
        } catch (err) {
            console.error("Search error:", err);
            setError("Failed to fetch jobs. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-6 md:p-12">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100 p-8 md:p-12 mb-16 border border-gray-100 relative overflow-hidden"
            >
                {/* Decorative background shape */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-40"></div>

                <div className="relative z-10 text-center mb-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-black mb-4">
                        <Sparkles className="w-4 h-4" />
                        MULTI-PLATFORM SEARCH ENGINE
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                        Find Your <span className="text-indigo-600">Dream Career</span>
                    </h2>
                </div>

                <form onSubmit={handleSearch} className="relative z-10 grid grid-cols-1 md:grid-cols-7 gap-4">
                    <div className="md:col-span-3 relative">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <Briefcase className="h-6 w-6 text-indigo-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Job role, skills, or platform..."
                            className="block w-full pl-14 pr-4 py-6 border border-gray-100 rounded-[1.5rem] bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>

                    <div className="md:col-span-2 relative">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <MapPin className="h-6 w-6 text-indigo-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="City or Remote..."
                            className="block w-full pl-14 pr-4 py-6 border border-gray-100 rounded-[1.5rem] bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="md:col-span-2 flex justify-center items-center py-6 px-10 rounded-[1.5rem] shadow-xl shadow-indigo-100 text-xl font-black text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 transition-all cursor-pointer group"
                    >
                        {loading ? (
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                Searching...
                            </div>
                        ) : (
                            <>
                                Search Jobs <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>
            </motion.div>

            {error && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-red-50 border-l-8 border-red-500 p-8 mb-12 rounded-[2rem] flex items-center gap-4 shadow-lg shadow-red-50"
                >
                    <Globe className="h-8 w-8 text-red-500" />
                    <p className="text-red-700 text-xl font-bold">{error}</p>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {jobs.map((job, index) => (
                        <motion.div 
                            key={index} 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="group bg-white rounded-[2rem] border border-gray-100 p-8 shadow-2xl shadow-indigo-50 hover:shadow-indigo-100 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
                        >
                            {/* Source Tab */}
                            <div className="absolute top-0 right-0 bg-indigo-600 text-white px-6 py-2 rounded-bl-3xl text-sm font-black shadow-lg flex items-center gap-2">
                                <Globe className="w-4 h-4" />
                                {job.source || 'Aggregated'}
                            </div>

                            <div className="mb-6 pt-4">
                                <h3 className="text-2xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors leading-tight">
                                    {job.title}
                                </h3>
                                <p className="text-gray-500 font-bold flex items-center gap-2 mt-3 text-lg">
                                    <div className="bg-gray-100 p-1.5 rounded-lg group-hover:bg-indigo-50 transition-colors">
                                        <Briefcase className="w-5 h-5 text-indigo-600" />
                                    </div>
                                    {job.company}
                                </p>
                            </div>
                            
                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-gray-600 font-medium">
                                    <MapPin className="w-6 h-6 text-red-500" />
                                    <span className="text-lg">{job.location}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-600 font-medium">
                                    <IndianRupee className="w-6 h-6 text-green-500" />
                                    <span className="text-lg">
                                        {typeof job.salary === 'number' ? `₹ ${job.salary.toLocaleString()}` : job.salary || "Open Scale"}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-indigo-600/60 font-black text-xs uppercase tracking-[0.2em] pt-2">
                                    <Zap className="w-4 h-4" /> Real-time detection active
                                </div>
                            </div>
                            
                            <div className="border-t border-gray-50 pt-6 mt-auto">
                                <a 
                                    href={job.redirect_url} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="w-full inline-flex items-center justify-center gap-3 bg-gray-50 text-indigo-600 font-black py-4 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-300 text-lg shadow-sm"
                                >
                                    Apply on {job.source || 'Platform'}
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {!loading && jobs.length === 0 && !error && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-24 bg-white rounded-[3rem] border-4 border-dashed border-gray-100 shadow-inner"
                >
                  <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-12 h-12 text-indigo-300" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-800 mb-2">Ready to Search?</h3>
                  <p className="text-gray-400 text-lg font-medium">Input your career goals and we'll scan 10+ platforms instantly.</p>
                </motion.div>
            )}
        </div>
    );
};

const ArrowRight = ({ className }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12H19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default JobList;
