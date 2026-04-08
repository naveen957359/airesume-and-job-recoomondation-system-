import React, { useEffect, useState } from "react";
import axios from "axios";
import { Briefcase, MapPin, ExternalLink, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const HomeJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/home-jobs?query=Software Engineer");
                setJobs(res.data);
            } catch (err) {
                console.error("Error fetching home jobs:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-80 bg-gray-50 rounded-3xl animate-pulse border border-gray-100"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {jobs.map((job, index) => (
                <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -8 }}
                    className="group p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-2xl transition-all duration-500 relative flex flex-col h-full overflow-hidden"
                >
                    {/* Subtle Gradient Accent */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Source Badge with Glow */}
                    <div className="absolute top-0 right-0 mt-4 mr-4">
                        <span className="px-3 py-1 bg-indigo-50 text-[10px] font-black text-indigo-600 uppercase rounded-full border border-indigo-100 flex items-center gap-1.5 shadow-sm">
                            <Globe className="w-3 h-3" />
                            {job.source}
                        </span>
                    </div>

                    <div className="mb-6">
                        <h3 className="font-extrabold text-gray-900 text-xl mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-tight" title={job.title}>
                            {job.title}
                        </h3>
                        <p className="text-sm text-gray-500 font-bold mb-4 flex items-center gap-2">
                             <Briefcase className="w-4 h-4 text-indigo-400" />
                             {job.company}
                        </p>
                    </div>

                    <div className="flex items-center text-xs text-gray-400 font-medium mb-8 mt-auto">
                        <MapPin className="h-4 w-4 mr-2 text-rose-400" />
                        {job.location}
                    </div>

                    <div className="mt-auto">
                        <motion.a 
                            whileTap={{ scale: 0.95 }}
                            href={job.link} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="w-full inline-flex justify-center items-center py-4 bg-gray-900 text-white text-sm font-black rounded-2xl hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-200 transition-all duration-300 uppercase tracking-widest"
                        >
                            Quick Apply
                            <ExternalLink className="ml-3 w-4 h-4" />
                        </motion.a>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default HomeJobs;
