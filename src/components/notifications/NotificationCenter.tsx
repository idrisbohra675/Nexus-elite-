import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Info, Zap, Sparkles, CheckCheck, Trash2 } from 'lucide-react';
import { useNotifications } from '@/contexts/NotificationContext';
import { cn } from '@/lib/utils';

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } = useNotifications();

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-11 h-11 rounded-2xl bg-paper border border-accent/40 flex items-center justify-center text-primary hover:bg-white transition-all shadow-lg group"
      >
        <Bell size={22} strokeWidth={1.5} className="transition-transform" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-[8px] font-black text-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1 }}
              className="absolute top-14 right-0 w-[320px] md:w-[400px] z-[70]"
            >
              <div className="bg-paper border border-accent/50 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
                <header className="p-8 border-b border-primary/5 flex items-center justify-between bg-black/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <p className="text-accent font-bold text-[8px] tracking-[0.4em] uppercase mb-0.5">NEXUS CORE</p>
                      <h2 className="font-serif text-2xl font-bold text-primary italic leading-none">Intelligence</h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={markAllAsRead}
                      title="Mark all as read"
                      className="p-2 text-primary/40 hover:text-accent transition-colors"
                    >
                      <CheckCheck size={18} />
                    </button>
                    <button 
                      onClick={clearNotifications}
                      title="Clear all"
                      className="p-2 text-primary/40 hover:text-accent transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="p-2 text-primary/40 hover:text-accent transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                  {notifications.length === 0 ? (
                    <div className="py-20 text-center space-y-6">
                      <div className="w-20 h-20 bg-accent/5 rounded-[40px] flex items-center justify-center mx-auto text-accent/20 border border-accent/10">
                        <Sparkles size={40} strokeWidth={1} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-primary/10 text-xs font-black uppercase tracking-[0.3em] font-serif italic">Zen Mode</p>
                        <p className="text-primary/20 text-[10px] font-medium uppercase tracking-[0.1em]">No recent signals detected.</p>
                      </div>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <motion.div
                        key={notif.id}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                          "p-4 rounded-2xl border transition-all cursor-pointer group",
                          notif.read ? "bg-white/40 border-primary/5" : "bg-white border-accent/30 shadow-md"
                        )}
                        onClick={() => markAsRead(notif.id)}
                      >
                        <div className="flex gap-4">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                            notif.type === 'system' ? "bg-accent/10 text-accent" :
                            notif.type === 'message' ? "bg-blue-500/10 text-blue-600" : "bg-purple-500/10 text-purple-600"
                          )}>
                            {notif.type === 'system' ? <Zap size={14} /> :
                             notif.type === 'update' ? <Sparkles size={14} /> : <Info size={14} />}
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{notif.title}</p>
                              <span className="text-[8px] text-primary/30 font-bold uppercase">{new Date(notif.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <p className="text-[11px] text-primary/60 leading-relaxed font-serif italic">{notif.message}</p>
                          </div>
                          {!notif.read && (
                            <div className="w-1.5 h-1.5 rounded-full bg-accent self-center shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
                          )}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
