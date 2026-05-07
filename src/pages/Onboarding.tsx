import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LayoutDashboard, Sparkles, Rocket } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/lib/utils';

export default function Onboarding() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [name, setName] = useState(user?.display_name || '');
  const [isFinishing, setIsFinishing] = useState(false);

  const handleComplete = async () => {
    setIsFinishing(true);
    try {
      await updateProfile({
        display_name: name,
        onboarding_completed: true
      });
      showToast("Setup complete! Welcome to Nexus.", "success");
      navigate('/');
    } catch (error) {
      showToast("Error initializing node.", "error");
    } finally {
      setIsFinishing(false);
    }
  };

  const steps = [
    {
      title: "The Vision",
      subtitle: "NEXUS PERSPECTIVE",
      description: "Welcome to a new era of digital architecture. Nexus is your command center for high-stakes execution.",
      icon: <Rocket size={40} strokeWidth={1} />
    },
    {
      title: "Node Identity",
      subtitle: "AUTHENTICATION",
      description: "Every great architecture starts with a clean identifier. How should the system recognize you?",
      icon: <LayoutDashboard size={40} strokeWidth={1} />
    },
    {
      title: "The Pulse",
      subtitle: "REAL-TIME INTELLIGENCE",
      description: "Monitor your KPIs in real-time with our high-fidelity dashboard. Track projects, reach, and energy efficiency with precision.",
      icon: <Sparkles size={40} strokeWidth={1} />
    },
    {
      title: "Nexus Core",
      subtitle: "SIGNAL CENTER",
      description: "The top-right intelligence hub keeps you updated on every system signal and meaningful interaction.",
      icon: <Rocket size={40} strokeWidth={1} />
    }
  ];

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-from)_0%,_transparent_40%)] from-accent/10 transition-colors">
      <motion.div 
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="max-w-md w-full luxury-card p-10 md:p-12 space-y-12 border border-accent/20"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-accent/10 border border-accent/20 rounded-[30px] flex items-center justify-center text-accent mb-8 shadow-[0_0_30px_rgba(212,175,55,0.1)]">
            {step === 2 ? <LayoutDashboard size={40} strokeWidth={1} /> : steps[Math.min(step - 1, 3)].icon}
          </div>
          <div className="flex gap-1.5 mb-8">
            {[1, 2, 3, 4, 5].map((s) => (
              <div 
                key={s} 
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  s === step ? "w-8 bg-accent" : s < step ? "w-4 bg-accent/40" : "w-4 bg-white/10"
                )} 
              />
            ))}
          </div>
          <p className="text-accent font-medium text-[10px] tracking-[0.5em] uppercase mb-4">
            {step === 5 ? "FINALIZATION" : steps[step - 1].subtitle}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold italic text-champagne leading-none tracking-tighter">
            {step === 5 ? "Systems Ready." : steps[step - 1].title}
          </h1>
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 text-center">
            <p className="text-sm font-light text-champagne/60 leading-relaxed font-serif italic">
              {steps[0].description}
            </p>
            <Button 
              onClick={nextStep}
              className="w-full bg-accent text-primary h-16 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] gap-3 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              Begin Journey
              <Sparkles size={18} />
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="space-y-3 text-center">
              <p className="text-sm font-light text-champagne/60 leading-relaxed font-serif italic mb-6">
                {steps[1].description}
              </p>
              <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent/40 ml-2">Node Identifier</Label>
              <div className="relative">
                <Input 
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Alias"
                  className="h-16 bg-white/5 border-white/10 rounded-2xl text-xl font-medium px-8 text-champagne placeholder:text-white/10 focus:border-accent/40 transition-all font-serif italic"
                />
              </div>
            </div>
            <Button 
              onClick={nextStep}
              disabled={!name}
              className="w-full bg-accent text-primary h-16 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] gap-3 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              Confirm Identity
              <Sparkles size={18} />
            </Button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 text-center">
            <p className="text-sm font-light text-champagne/60 leading-relaxed font-serif italic">
              {steps[2].description}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-2 w-full bg-accent/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: i * 0.2, duration: 1 }}
                    className="h-full bg-accent"
                  />
                </div>
              ))}
            </div>
            <Button 
              onClick={nextStep}
              className="w-full bg-accent text-primary h-16 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] gap-3 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              Analyze Metrics
              <Sparkles size={18} />
            </Button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 text-center">
            <p className="text-sm font-light text-champagne/60 leading-relaxed font-serif italic">
              {steps[3].description}
            </p>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent animate-pulse">
                <Sparkles size={24} />
              </div>
              <p className="text-[10px] text-accent/60 font-bold uppercase tracking-widest">Protocol Active</p>
            </div>
            <Button 
              onClick={nextStep}
              className="w-full bg-accent text-primary h-16 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] gap-3 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
            >
              Final Sync
              <Rocket size={18} />
            </Button>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 text-center">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 ring-1 ring-white/5 group">
              <p className="text-[11px] font-bold text-accent uppercase tracking-widest mb-4">DEPLOYMENT READY</p>
              <p className="text-sm font-light text-champagne/60 leading-relaxed font-serif italic">
                Welcome, <span className="text-champagne font-bold not-italic">{name}</span>. <br />
                Your node environment is synced with Nexus Intelligence.
              </p>
            </div>
            <Button 
              onClick={handleComplete}
              disabled={isFinishing}
              className="w-full bg-accent text-primary h-16 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] gap-3 shadow-[0_20px_40px_rgba(212,175,55,0.2)] hover:scale-[1.02] active:scale-95 transition-all"
            >
              {isFinishing ? 'Initializing...' : 'Launch Dashboard'}
              <Rocket size={18} />
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
