import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import SkillList from '../components/SkillList';
import RecommendationList from '../components/RecommendationList';
import { Loader, AlertCircle, FileText, Sparkles, TrendingUp, Briefcase, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await api.get('/jobs/recommend');
                setData(res.data);
                setLoading(false);
            } catch (err) {
                if (err.response?.status === 400) {
                    setError('No resume found. Please upload a resume first.');
                } else {
                    setError('Failed to load dashboard data. Please try again later.');
                }
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 w-8 h-8" />
                </div>
                <p className="mt-6 text-gray-500 font-bold animate-pulse">Calculating Your Matches...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">
                
                <motion.header 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white shadow-2xl shadow-indigo-100 rounded-[2rem] p-8 md:p-12 border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden"
                >
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-50"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-indigo-600 text-white p-2 rounded-xl shadow-lg">
                                <Sparkles className="w-5 h-5" />
                            </span>
                            <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">AI Career Dashboard</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
                            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{user?.name?.split(' ')[0]}</span>!
                        </h1>
                        <p className="mt-4 text-xl text-gray-500 font-medium">
                            Your personalized career insights are ready.
                        </p>
                    </div>
                    <div className="relative z-10">
                        <Link to="/upload" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center group">
                            <FileText className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform"/>
                            Update My Resume
                        </Link>
                    </div>
                </motion.header>

                {error ? (
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white border-2 border-dashed border-indigo-200 p-16 rounded-[3rem] shadow-xl text-center max-w-2xl mx-auto"
                    >
                        <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                            <AlertCircle className="h-12 w-12 text-indigo-600" />
                        </div>
                        <h3 className="text-3xl font-black text-gray-900 mb-4">Ready to find your match?</h3>
                        <p className="text-xl text-gray-500 mb-10 leading-relaxed font-medium">
                            {error} Our AI needs your latest resume to start recommending the perfect roles.
                        </p>
                        <button
                            onClick={() => navigate('/upload')}
                            className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-indigo-100"
                        >
                            Upload Resume Now
                        </button>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                        {/* Skills Section */}
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="col-span-1"
                        >
                            <div className="bg-white shadow-2xl shadow-indigo-100 rounded-[2.5rem] p-8 border border-gray-100 h-full">
                                <div className="flex items-center gap-3 mb-8 border-b border-gray-50 pb-6">
                                    <div className="bg-orange-100 p-2 rounded-xl">
                                        <TrendingUp className="w-6 h-6 text-orange-600" />
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Your Skills</h2>
                                </div>
                                <SkillList skills={data?.userSkills || []} />
                            </div>
                        </motion.div>

                        {/* Recommendations Section */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="col-span-1 lg:col-span-3"
                        >
                            <div className="bg-white shadow-2xl shadow-indigo-100 rounded-[2.5rem] p-8 md:p-12 border border-gray-100">
                                <div className="flex items-center justify-between mb-10 border-b border-gray-50 pb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-green-100 p-2 rounded-xl">
                                            <Briefcase className="w-6 h-6 text-green-600" />
                                        </div>
                                        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Top Recommendations</h2>
                                    </div>
                                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full font-bold text-sm">
                                        <Zap className="w-4 h-4" /> Based on AI Matching
                                    </div>
                                </div>
                                <RecommendationList recommendations={data?.recommendations || []} />
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
