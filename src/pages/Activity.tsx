import React from 'react';
import { Bell, CheckCircle2, MessageSquare, AlertCircle, Info } from 'lucide-react';
import { mockActivities } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/useToast';

import { motion } from 'framer-motion';

export default function Activity() {
  const { showToast } = useToast();
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'milestone': return <CheckCircle2 size={22} strokeWidth={1.5} />;
      case 'alert': return <AlertCircle size={22} strokeWidth={1.5} />;
      default: return <Info size={22} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Espresso Top Section */}
      <section className="px-6 md:px-10 pt-12 pb-20 space-y-12">
        <header>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-accent/60 font-medium text-[10px] tracking-[0.4em] uppercase mb-4">REAL-TIME FEED</p>
            <h1 className="font-serif text-5xl md:text-7xl font-black italic text-champagne tracking-tighter">Activity.</h1>
          </motion.div>
        </header>
      </section>

      {/* Silk Feed Section */}
      <section className="silk-feed flex-1 px-6 md:px-10 pt-20 pb-32">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {mockActivities.map((activity, i) => (
              <motion.div 
                key={activity.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => showToast(`Activity record accessed.`, "info")}
                className={cn(
                  "group relative bg-white/40 backdrop-blur-sm border border-primary/5 p-6 md:p-8 rounded-[40px] flex gap-6 items-start cursor-pointer hover:bg-white hover:shadow-2xl transition-all duration-700",
                  !activity.read && "bg-white/80"
                )}
              >
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500",
                  activity.type === 'milestone' ? "bg-green-50 text-green-600" : 
                  activity.type === 'alert' ? "bg-red-50 text-red-600" : 
                  "bg-blue-50 text-blue-600",
                  "group-hover:bg-primary group-hover:text-champagne"
                )}>
                  {getIcon(activity.type)}
                </div>
                
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-lg text-primary/80 group-hover:text-primary transition-colors">{activity.title}</h3>
                      {!activity.read && (
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-primary/30 uppercase tracking-[0.2em] font-mono">
                      {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-sm text-primary/40 leading-relaxed max-w-xl font-sans group-hover:text-primary/60 transition-colors">
                    {activity.description}
                  </p>
                </div>
                
                {/* Visual Accent */}
                <div className="absolute top-1/2 -translate-y-1/2 right-8 opacity-0 group-hover:opacity-10 transition-opacity">
                  <Bell size={40} strokeWidth={1} className="text-primary" />
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center mt-12">
            <button 
              onClick={() => showToast("Archive restricted.", "info")}
              className="group h-14 px-10 bg-primary/5 border border-primary/5 rounded-2xl flex items-center justify-center text-[10px] font-bold text-primary/30 uppercase tracking-[0.3em] hover:bg-primary hover:text-champagne transition-all"
            >
              No more system updates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
