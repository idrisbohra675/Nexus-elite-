import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockActivities } from '@/lib/mockData';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Target, Zap, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { label: 'ACTIVE PROJECTS', value: '12', icon: Target },
    { label: 'TOTAL REACH', value: '42.5k', icon: Users },
    { label: 'CONVERSION', value: '+14%', icon: TrendingUp },
    { label: 'ENERGY USED', value: '1.2kW', icon: Zap },
  ];

  return (
    <div className="flex flex-col min-h-full">
      {/* Espresso Top Section */}
      <section className="px-6 md:px-10 pt-4 pb-16 space-y-10 relative">
        <header>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent/60 font-medium text-[9px] md:text-[10px] tracking-[0.4em] uppercase mb-3"
          >
            SYSTEMS ONLINE
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-0"
          >
            <h1 className="font-serif text-6xl md:text-8xl leading-[0.8] tracking-tighter text-champagne">
              Welcome,
            </h1>
            <h2 className="font-serif text-5xl md:text-7xl italic font-light text-champagne opacity-90 tracking-tighter">
              {user?.display_name?.split(' ')[0] || 'Alex'}.
            </h2>
          </motion.div>
        </header>

        {/* 2x2 Metric Grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-8 max-w-4xl">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="luxury-card group p-6 md:p-8 flex flex-col justify-between aspect-square md:aspect-auto md:min-h-[220px]"
            >
              <div className="relative z-10">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-accent/5 ring-1 ring-accent/20 flex items-center justify-center text-accent mb-6 group-hover:ring-accent/40 transition-all">
                  <stat.icon size={20} strokeWidth={1.2} className="md:w-6 md:h-6" />
                </div>
                <p className="text-[8px] md:text-[10px] font-bold text-champagne/30 tracking-[0.2em] mb-1 font-sans">{stat.label}</p>
                <p className="text-2xl md:text-4xl font-serif font-medium text-champagne tracking-tight">
                  {stat.value}
                </p>
              </div>
              
              {/* Sacred Geometry Background */}
              <div className="geometric-pattern opacity-[0.07] group-hover:opacity-[0.12] transition-opacity" />
              
              {/* Inner Glow Overlay */}
              <div className="absolute inset-0 rounded-[40px] shadow-[inset_0_0_25px_rgba(212,175,55,0.03)] pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Silk Feed Section */}
      <section className="silk-feed flex-1 px-6 md:px-10 pt-14 pb-32">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-baseline justify-between px-2">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold italic text-primary tracking-tight">Recent Pulse</h2>
            <button 
              onClick={() => navigate('/activity')}
              className="text-[9px] md:text-[10px] font-bold text-primary/40 tracking-[0.2em] uppercase hover:text-accent transition-colors border-b border-transparent hover:border-accent"
            >
              VIEW ALL
            </button>
          </div>

          <div className="space-y-3">
            {mockActivities.slice(0, 3).map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                onClick={() => navigate('/activity')}
                className="group relative bg-[#FBF9F6]/40 backdrop-blur-sm border border-primary/5 p-5 md:p-6 rounded-[32px] flex gap-5 md:gap-6 items-center cursor-pointer hover:bg-white hover:shadow-2xl transition-all duration-700"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-[22px] bg-primary/5 border border-primary/5 flex items-center justify-center text-primary/60 relative overflow-hidden group-hover:bg-primary group-hover:text-champagne transition-all duration-700">
                  <Target size={18} md:size={20} strokeWidth={1.2} className="relative z-10" />
                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-sm md:text-base text-primary/80 group-hover:text-primary transition-colors">{activity.title}</h3>
                    {i === 0 && (
                      <span className="px-2 py-0.5 bg-accent text-[8px] font-black text-white rounded-full uppercase tracking-tighter">New</span>
                    )}
                  </div>
                  <p className="text-[11px] md:text-sm text-primary/40 leading-relaxed font-sans max-w-lg">{activity.description}</p>
                </div>
                
                {/* Subtle Geometric Background Accent */}
                <div className="absolute right-0 top-0 bottom-0 w-24 opacity-[0.02] pointer-events-none group-hover:opacity-[0.05] transition-opacity overflow-hidden">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-150 rotate-45">
                    <path d="M50 0L100 50L50 100L0 50Z" stroke="currentColor" strokeWidth="0.5" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
