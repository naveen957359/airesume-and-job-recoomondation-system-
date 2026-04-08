import React, { useEffect, useState } from "react";
import axios from "axios";
import { Zap, Trophy, Rocket, GraduationCap, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Opportunities = ({ skills }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const skillsQuery = Array.isArray(skills) ? skills.join(",") : skills;
      if (!skillsQuery) return;

      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/opportunities/recommend?skills=${skillsQuery}`
        );
        setData(res.data);
      } catch (err) {
        console.error("Opportunities Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [skills]);

  if (!skills || (Array.isArray(skills) && skills.length === 0)) return null;

  // Safe color mapping to prevent Tailwind purging
  const colorMap = {
    'bg-blue-600': 'bg-blue-600',
    'bg-indigo-600': 'bg-indigo-600',
    'bg-purple-600': 'bg-purple-600',
    'bg-fuchsia-600': 'bg-fuchsia-600',
    'bg-cyan-600': 'bg-cyan-600',
    'bg-emerald-600': 'bg-emerald-600'
  };

  const getIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'internship': return <GraduationCap className="w-6 h-6" />;
      case 'hackathon': return <Zap className="w-6 h-6" />;
      case 'competition': return <Trophy className="w-6 h-6" />;
      default: return <Rocket className="w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 mb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-gray-100 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Sparkles className="text-indigo-600 w-8 h-8" />
            AI Recommended Path
          </h2>
          <p className="text-gray-500 mt-2 text-lg">Personalized activities to boost your professional profile.</p>
        </div>
        <span className="bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 uppercase tracking-widest">
           Skill Match Active
        </span>
      </div>

      <div className="">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map(i => <div key={i} className="h-48 bg-gray-100 rounded-3xl"></div>)}
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
             <Rocket className="w-16 h-16 text-gray-300 mx-auto mb-4" />
             <p className="text-gray-500 text-xl font-medium italic">Unlock recommendations by uploading your resume.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open(item.link, "_blank")}
                className={`group relative ${colorMap[item.color] || 'bg-indigo-600'} text-white p-6 rounded-3xl cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between h-56`}
              >
                {/* Visual Flare */}
                <div className="absolute top-0 right-0 -m-6 w-32 h-32 bg-white/20 rounded-full blur-3xl group-hover:scale-125 transition-all duration-500"></div>

                <div className="flex justify-between items-start relative z-10">
                  <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/30">
                    {getIcon(item.type)}
                  </div>
                  <div className="bg-black/30 text-xs font-black uppercase px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    {item.matchScore} Matches
                  </div>
                </div>

                <div className="relative z-10 mt-4">
                  <h3 className="font-extrabold text-2xl mb-1">{item.title}</h3>
                  <p className="text-white/80 font-medium">Trending on major platforms</p>
                </div>
                
                <div className="relative z-10 mt-6 flex items-center gap-2 text-sm font-black border-t border-white/20 pt-4 group-hover:gap-4 transition-all uppercase tracking-widest">
                  Explore Activity <ChevronRight className="w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Opportunities;
