import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, Sparkles, ArrowLeft } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', { name, email, password });
            login(res.data.user, res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50/50 relative overflow-hidden px-4">
            {/* Ambient Background Elements */}
            <div className="absolute -top-10 -left-10 w-80 h-80 bg-indigo-100 rounded-full blur-[100px] opacity-60"></div>
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-100 rounded-full blur-[120px] opacity-50"></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl w-full relative z-10 py-12"
            >
                <div className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl shadow-indigo-100 border border-gray-100 text-center">
                    <motion.div 
                        initial={{ y: -20 }}
                        animate={{ y: 0 }}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-black mb-10"
                    >
                        <Sparkles className="w-4 h-4" />
                        JOIN THE FUTURE OF WORK
                    </motion.div>
                    
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Create your Profile</h2>
                    <p className="text-gray-500 font-medium mb-12 text-lg">Start matching with AI-curated opportunities today.</p>

                    <form className="space-y-6 text-left" onSubmit={handleSubmit}>
                        {error && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                className="text-red-600 text-sm font-bold text-center bg-red-50 py-4 rounded-2xl border border-red-100 shadow-sm"
                            >
                                {error}
                            </motion.div>
                        )}
                        
                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 ml-4 uppercase tracking-[0.2em]">Full Name</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="block w-full pl-14 pr-6 py-5 border border-gray-100 rounded-3xl bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 ml-4 uppercase tracking-[0.2em]">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="block w-full pl-14 pr-6 py-5 border border-gray-100 rounded-3xl bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                                        placeholder="john@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 ml-4 uppercase tracking-[0.2em]">Password</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        className="block w-full pl-14 pr-6 py-5 border border-gray-100 rounded-3xl bg-gray-50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-bold text-gray-900 shadow-inner"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full flex justify-center items-center py-6 px-4 rounded-[2rem] text-white bg-indigo-600 hover:bg-indigo-700 font-black text-2xl shadow-2xl shadow-indigo-200 transition-all gap-4"
                            >
                                <UserPlus className="w-7 h-7" /> Get Started
                            </motion.button>
                        </div>
                    </form>

                    <div className="mt-12 pt-10 border-t border-gray-50 flex items-center justify-center gap-3">
                        <span className="text-gray-500 font-medium">Already have an account?</span>
                        <Link to="/login" className="font-black text-indigo-600 hover:text-indigo-500 flex items-center gap-1.5 transition-colors">
                            Sign In <ArrowLeft className="w-4 h-4 rotate-180" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
