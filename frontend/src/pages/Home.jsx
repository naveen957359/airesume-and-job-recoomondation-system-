import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Zap, CheckCircle, Upload, Search, ArrowRight, Sparkles, Star, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import HomeJobs from '../components/HomeJobs';
import Opportunities from '../components/Opportunities';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Ultra-Premium Hero Section */}
            <header className="relative min-h-[90vh] flex items-center justify-center bg-[#05070a] text-white overflow-hidden pt-20">
                {/* Dynamic Background Elements */}
                <div className="absolute inset-0 z-0">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0.2, scale: 1.2 }}
                        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-indigo-600/30 blur-[120px] rounded-full"
                    ></motion.div>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0.15, scale: 1.3 }}
                        transition={{ duration: 5, delay: 1, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-fuchsia-600/20 blur-[150px] rounded-full"
                    ></motion.div>
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 contrast-150 brightness-110"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 text-indigo-300 font-bold text-sm mb-12 shadow-2xl"
                    >
                        <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                        Next-Gen AI Career Matching Is Here
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl md:text-[5.5rem] font-black leading-[1.1] tracking-tighter mb-8"
                    >
                        Your Future, <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400">AI-Perfected.</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-14 font-medium"
                    >
                        Skip the search. Let our neural engine analyze your resume and deliver 
                        high-impact roles that match your exact DNA.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link to="/register" className="group relative px-10 py-5 bg-indigo-600 rounded-2xl font-black text-xl shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:bg-indigo-500 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden">
                            <span className="relative z-10">Analyze My Resume</span>
                            <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </Link>
                        <Link to="/jobs" className="px-10 py-5 rounded-2xl font-black text-xl border-2 border-white/10 hover:border-white/30 backdrop-blur-md transition-all flex items-center justify-center gap-3 text-white">
                            Browse Opportunities
                        </Link>
                    </motion.div>

                    {/* Trust Badges */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="mt-24 flex flex-wrap justify-center items-center gap-12 text-gray-500 font-bold uppercase tracking-[0.2em] text-xs"
                    >
                        <div className="flex items-center gap-3 hover:text-white transition-colors"><ShieldCheck className="w-5 h-5"/> Secure Privacy</div>
                        <div className="flex items-center gap-3 hover:text-white transition-colors"><Globe className="w-5 h-5"/> Global Reach</div>
                        <div className="flex items-center gap-3 hover:text-white transition-colors"><Star className="w-5 h-5"/> Top Rated AI</div>
                    </motion.div>
                </div>

                {/* Floating 3D Elements Placeholder */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div animate={{ y: [0, -30, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-[20%] right-[15%] opacity-20"><Briefcase className="w-24 h-24 text-indigo-400 rotate-12"/></motion.div>
                    <motion.div animate={{ y: [0, 40, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-[25%] left-[10%] opacity-20"><Zap className="w-32 h-32 text-purple-400 -rotate-12"/></motion.div>
                </div>
            </header>

            {/* Impact Stats Section */}
            <div className="relative z-20 -mt-16 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {[
                    { label: "Jobs Analyzed", value: "2M+", color: "from-blue-600 to-indigo-600" },
                    { label: "Success Rate", value: "98%", color: "from-indigo-600 to-purple-600" },
                    { label: "Top Developers", value: "500K+", color: "from-purple-600 to-pink-600" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-gray-100 flex flex-col items-center text-center group transition-all duration-500 hover:shadow-indigo-100"
                    >
                        <div className={`text-5xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r ${stat.color} group-hover:scale-110 transition-transform`}>{stat.value}</div>
                        <div className="text-gray-500 font-bold uppercase tracking-widest text-sm">{stat.label}</div>
                    </motion.div>
                ))}
            </div>

            <main className="max-w-7xl mx-auto px-6 mb-32 space-y-24">
                {/* AI Recommendations Section */}
                <section>
                    <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-4">Recommended for You</h2>
                            <p className="text-gray-500 text-lg font-medium leading-relaxed">Based on current market trends and elite hiring patterns, here’s where you belong.</p>
                        </div>
                    </div>
                    <Opportunities skills={["react", "node", "mongodb", "python"]} />
                </section>
                
                {/* Live Feed Section */}
                <section className="bg-[#f8faff] rounded-[4rem] p-12 md:p-20 border border-indigo-50 shadow-inner overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/20 blur-[100px] rounded-full -mr-32 -mt-32"></div>
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
                        <div>
                            <div className="flex items-center gap-3 text-indigo-600 font-bold mb-4">
                                <span className="flex h-3 w-3 bg-indigo-600 rounded-full animate-ping"></span>
                                LIVE FEED ACTIVE
                            </div>
                            <h2 className="text-5xl font-black text-gray-900 tracking-tight leading-tight">Trending Opportunities</h2>
                        </div>
                        <Link to="/jobs" className="group px-8 py-4 bg-white rounded-[1.5rem] shadow-xl text-indigo-600 font-bold flex items-center gap-3 hover:bg-indigo-600 hover:text-white transition-all duration-[400ms]">
                            Explore Universe <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform"/>
                        </Link>
                    </div>
                    <HomeJobs />
                </section>

                {/* Why CareerAI? */}
                <section className="py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { icon: <Upload className="w-8 h-8"/>, title: "Next-Gen Analysis", desc: "Our neural engines don't just read keywords; they understand your potential and career trajectory." },
                        { icon: <CheckCircle className="w-8 h-8"/>, title: "Verified Matches", desc: "Every recommendation is vetted against active hiring budgets to ensure you're never wasting time." },
                        { icon: <Zap className="w-8 h-8"/>, title: "Speed to Offer", desc: "Users on our platform secure interviews 3x faster than traditional job boards by hitting the right desks directly." }
                    ].map((feature, i) => (
                        <div key={i} className="group p-12 rounded-[3.5rem] bg-white border border-gray-100 shadow-xl hover:shadow-indigo-50 transition-all duration-500 hover:-translate-y-3">
                            <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-10 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-3xl font-black mb-6 text-gray-900 leading-tight">{feature.title}</h3>
                            <p className="text-gray-500 text-xl font-medium leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </section>
            </main>

            {/* Signature Footer */}
            <footer className="bg-[#05070a] pt-32 pb-16 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-24 border-b border-white/5 pb-24">
                        <div className="max-w-xl">
                            <div className="flex items-center gap-4 mb-10 group cursor-pointer">
                                <div className="bg-indigo-600 p-3 rounded-2xl shadow-2xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                                    <Briefcase className="h-8 w-8" />
                                </div>
                                <span className="text-4xl font-black tracking-tighter">CareerAI</span>
                            </div>
                            <h2 className="text-5xl font-extrabold mb-10 leading-[1.1] tracking-tight">Stop searching. <br/><span className="text-indigo-400">Start being found.</span></h2>
                            <Link to="/register" className="inline-flex px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-indigo-400 hover:text-white transition-all duration-500 shadow-2xl text-xl">
                                Join the Elite 1%
                            </Link>
                        </div>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-20 gap-y-12">
                            <div>
                                <h4 className="font-black uppercase tracking-[0.2em] text-sm mb-8 text-gray-500">Platform</h4>
                                <ul className="space-y-4 text-gray-400 font-bold text-lg">
                                    <li className="hover:text-white cursor-pointer transition">Analyzer</li>
                                    <li className="hover:text-white cursor-pointer transition">Marketplace</li>
                                    <li className="hover:text-white cursor-pointer transition">Intelligence</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-[0.2em] text-sm mb-8 text-gray-500">Company</h4>
                                <ul className="space-y-4 text-gray-400 font-bold text-lg">
                                    <li className="hover:text-white cursor-pointer transition">About Us</li>
                                    <li className="hover:text-white cursor-pointer transition">Our Tech</li>
                                    <li className="hover:text-white cursor-pointer transition">Security</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-gray-600 font-bold text-sm">
                        <div>&copy; 2026 CAREERAI PLATFORMS INC. ALL RIGHTS RESERVED.</div>
                        <div className="flex gap-10">
                            <span className="hover:text-white cursor-pointer transition">PRIVACY POLICY</span>
                            <span className="hover:text-white cursor-pointer transition">TERMS OF SERVICE</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
