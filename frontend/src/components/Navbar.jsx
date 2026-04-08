import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Briefcase, FileText, LayoutDashboard, LogOut, Search, Sparkles } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center group">
                            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                                <Briefcase className="h-6 w-6 text-white" />
                            </div>
                            <span className="ml-3 text-2xl font-black text-gray-900 tracking-tight">CareerAI</span>
                        </Link>
                    </div>
                    
                    <div className="flex items-center">
                        {user ? (
                            <div className="flex items-center space-x-2 md:space-x-8">
                                <Link to="/dashboard" className={`px-3 py-2 rounded-xl flex items-center transition-all duration-300 font-bold ${isActive('/dashboard') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}>
                                    <LayoutDashboard className="h-5 w-5 mr-1" />
                                    <span className="hidden md:inline">Dashboard</span>
                                </Link>
                                <Link to="/upload" className={`px-3 py-2 rounded-xl flex items-center transition-all duration-300 font-bold ${isActive('/upload') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}>
                                    <FileText className="h-5 w-5 mr-1" />
                                    <span className="hidden md:inline">Upload Resume</span>
                                </Link>
                                <Link to="/jobs" className={`px-3 py-2 rounded-xl flex items-center transition-all duration-300 font-bold ${isActive('/jobs') ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:text-indigo-600'}`}>
                                    <Search className="h-5 w-5 mr-1 text-blue-500" />
                                    <span className="hidden md:inline">Search Jobs</span>
                                </Link>
                                
                                <div className="flex items-center border-l pl-6 border-gray-200 gap-6">
                                    <div className="hidden lg:flex items-center gap-2">
                                        <div className="bg-gray-100 h-8 w-8 rounded-full flex items-center justify-center font-bold text-gray-600">
                                            {user.name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-bold text-gray-700">Hi, {user.name.split(' ')[0]}</span>
                                    </div>
                                    <button 
                                        onClick={handleLogout}
                                        className="text-gray-500 hover:text-red-600 flex items-center transition font-bold"
                                    >
                                        <LogOut className="h-5 w-5 mr-1" />
                                        <span className="hidden md:inline">Logout</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-6">
                                <Link to="/jobs" className="text-gray-500 hover:text-indigo-600 font-bold transition flex items-center">
                                    <Search className="h-4 w-4 mr-1.5 text-blue-500" />
                                    Jobs
                                </Link>
                                <Link to="/login" className="text-gray-500 hover:text-indigo-600 font-bold transition">
                                    Login
                                </Link>
                                <Link to="/register" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all duration-300 shadow-xl shadow-indigo-100 flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
