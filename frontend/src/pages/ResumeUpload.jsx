import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { UploadCloud, CheckCircle, FileText, AlertCircle, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SkillList from '../components/SkillList';

const ResumeUpload = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [extractedSkills, setExtractedSkills] = useState([]);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
        setSuccess('');
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) {
            setError('Please select a PDF resume to upload');
            return;
        }

        const formData = new FormData();
        formData.append('resume', file);

        setLoading(true);
        setError('');
        try {
            const res = await api.post('/resume/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setSuccess(res.data.message || 'Resume processed successfully!');
            setExtractedSkills(res.data.skills || []);
        } catch (err) {
            setError(err.response?.data?.message || 'Error uploading file');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-100/50 to-transparent -z-10"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -z-10"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        AI Extraction Engine v2.0
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                        Power Up Your <span className="text-indigo-600">Job Hunt</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Our advanced AI parses your experience to highlight your true potential and matches you with top-tier roles.
                    </p>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden relative">
                    <div className="px-8 py-12 md:px-12">
                        <form onSubmit={handleUpload} className="space-y-8">
                            <motion.div 
                                whileHover={{ scale: 1.01 }}
                                className={`relative group border-4 border-dashed rounded-[2rem] p-12 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
                                    file ? 'border-indigo-400 bg-indigo-50/30' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                                }`}
                            >
                                {!file ? (
                                    <>
                                        <div className="bg-indigo-100 p-6 rounded-3xl mb-6 shadow-inner text-indigo-600 group-hover:scale-110 transition-transform duration-500">
                                            <UploadCloud className="h-12 w-12" />
                                        </div>
                                        <div className="text-center">
                                            <label htmlFor="file-upload" className="relative cursor-pointer focus-within:outline-none">
                                                <span className="text-2xl font-bold text-gray-900 block mb-2">Drop your PDF resume here</span>
                                                <span className="text-indigo-600 font-black uppercase tracking-widest text-sm hover:text-indigo-500 underline decoration-indigo-200 underline-offset-4">
                                                    or select from computer
                                                </span>
                                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf" />
                                            </label>
                                            <p className="mt-4 text-gray-400 font-medium italic">Supports high-quality PDF files up to 10MB</p>
                                        </div>
                                    </>
                                ) : (
                                    <motion.div 
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-center w-full"
                                    >
                                        <div className="bg-indigo-600 p-6 rounded-3xl mb-6 shadow-xl text-white inline-block">
                                            <FileText className="h-12 w-12" />
                                        </div>
                                        <p className="text-2xl font-black text-gray-900 mb-2 truncate max-w-md mx-auto">{file.name}</p>
                                        <div className="flex items-center justify-center gap-4 mt-6">
                                            <button 
                                                type="button" 
                                                onClick={() => setFile(null)} 
                                                className="px-6 py-2 rounded-xl text-sm font-black text-red-500 hover:bg-red-50 transition-colors uppercase tracking-widest"
                                            >
                                                Discard File
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>

                            <AnimatePresence>
                                {error && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="bg-red-50 border-l-8 border-red-500 p-6 rounded-2xl flex items-start gap-4"
                                    >
                                        <AlertCircle className="h-6 w-6 text-red-500 shrink-0" />
                                        <p className="text-red-700 font-bold">{error}</p>
                                    </motion.div>
                                )}

                                {success && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        className="bg-indigo-600 p-8 rounded-[2rem] text-white shadow-xl shadow-indigo-200"
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-white/20 p-2 rounded-lg">
                                                <CheckCircle className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-2xl font-black tracking-tight">{success}</h3>
                                        </div>
                                        <p className="text-indigo-100 text-lg font-medium">
                                            Our AI intelligence mapped <span className="text-white font-black underline underline-offset-4">{extractedSkills.length} core competencies</span> from your profile.
                                        </p>
                                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                            <button
                                                onClick={() => navigate('/dashboard')}
                                                className="flex-1 bg-white text-indigo-700 px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2"
                                            >
                                                Go to Dashboard <ArrowRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {!success && (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    disabled={loading || !file}
                                    className={`w-full py-6 rounded-3xl font-black text-xl shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 ${
                                        loading || !file ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-300'
                                    }`}
                                >
                                    {loading ? (
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Analyzing with AI...
                                        </div>
                                    ) : (
                                        <>
                                            <Zap className="w-6 h-6 text-yellow-300" />
                                            Upload and Extract Skills
                                        </>
                                    )}
                                </motion.button>
                            )}
                        </form>
                    </div>

                    <AnimatePresence>
                        {extractedSkills.length > 0 && (
                            <motion.div 
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="bg-gray-50/80 backdrop-blur-sm border-t border-gray-100 p-12"
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="bg-indigo-600 p-1.5 rounded-lg shadow-lg">
                                        <Sparkles className="h-5 w-5 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">Intelligence Preview</h3>
                                </div>
                                <SkillList skills={extractedSkills} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

export default ResumeUpload;
