import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Sparkles, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data.user, res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50/50 relative overflow-hidden px-4">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 rounded-full -mr-32 -mt-32 blur-3xl opacity-60 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full -ml-32 -mb-32 blur-3xl opacity-60"></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full relative z-10"
            >
                <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-gray-100 text-center">
                    <motion.div 
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-8"
                    >
                        <Sparkles className="w-4 h-4" />
                        AI-Powered Matching
                    </motion.div>
                    
                    <h2 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Welcome Back</h2>
                    <p className="text-gray-500 font-medium mb-10">Sign in to continue your career journey.</p>

                    <form className="space-y-6 text-left" onSubmit={handleSubmit}>
                        {error && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                className="text-red-600 text-sm font-bold text-center bg-red-50 py-3 rounded-2xl border border-red-100"
                            >
                                {error}
                            </motion.div>
                        )}
                        
                        <div className="space-y-4">
                            <div className="relative group text-left">
                                <label className="text-sm font-bold text-gray-700 ml-4 mb-2 block uppercase tracking-widest">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="block w-full pl-12 pr-4 py-5 border border-gray-100 rounded-2xl bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                                        placeholder="name@company.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            
                            <div className="relative group text-left">
                                <label className="text-sm font-bold text-gray-700 ml-4 mb-2 block uppercase tracking-widest">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        className="block w-full pl-12 pr-4 py-5 border border-gray-100 rounded-2xl bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full flex justify-center items-center py-5 px-4 rounded-3xl text-white bg-indigo-600 hover:bg-indigo-700 font-black text-xl shadow-xl shadow-indigo-200 transition-all flex items-center gap-3"
                            >
                                Sign In <LogIn className="w-6 h-6" />
                            </motion.button>
                        </div>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-center gap-2">
                        <span className="text-gray-500 font-medium">New to CareerAI?</span>
                        <Link to="/register" className="font-black text-indigo-600 hover:text-indigo-500 flex items-center gap-1">
                            Create Account <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
