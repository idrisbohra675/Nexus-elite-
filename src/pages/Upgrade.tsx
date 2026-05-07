import React from 'react';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Check, Zap, Sparkles, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export default function Upgrade() {
  const { upgrade, isPremium } = useSubscription();
  const { updateProfile } = useAuth();
  const { showToast } = useToast();
  
  const handleUpgrade = async (planName: string) => {
    if (planName === 'Free') {
      showToast("You are already on the Free tier.", "info");
      return;
    }
    
    try {
      showToast(`Initiating upgrade to ${planName}...`, "info");
      await upgrade(planName.toLowerCase() as 'pro' | 'enterprise');
      await updateProfile({
        premium_status: planName.toLowerCase() as 'pro' | 'enterprise'
      });
      showToast(`Node upgrade to ${planName} finalized!`, "success");
    } catch (error) {
      showToast("Error processing upgrade.", "error");
    }
  };
  
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for exploring the system architecture.',
      features: ['Basic Analytics', '3 Projects', 'Community Support'],
      icon: Zap,
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'Unleash the full power of your production flow.',
      features: ['Real-time Pulse', 'Unlimited Projects', 'Priority Support', 'Custom Exports'],
      icon: Sparkles,
      accent: true,
    },
    {
      name: 'Enterprise',
      price: '$99',
      description: 'Scale your operations with global nodes.',
      features: ['Custom Integration', 'Dedicated Node', 'Full SLA', 'Security Audit'],
      icon: Building2,
    },
  ];

  return (
    <div className="flex flex-col min-h-full">
      <header className="px-6 md:px-10 pt-16 pb-20 text-center max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="text-accent font-medium text-[10px] tracking-[0.5em] uppercase mb-4">SCALABILITY MATRIX</p>
          <h1 className="font-serif text-5xl md:text-8xl font-black italic text-champagne tracking-tighter leading-none">
            Choose your <span className="text-accent/30">Node.</span>
          </h1>
          <div className="w-24 h-1 bg-accent/20 mx-auto mt-8 rounded-full" />
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-champagne/40 font-serif text-lg italic max-w-2xl mx-auto leading-relaxed"
        >
          Whether you're building solo or scaling a global network, we provide the processing power required for true luxury.
        </motion.p>
      </header>

      <div className="silk-feed flex-1 px-6 md:px-10 pt-24 pb-32">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-10 rounded-[48px] flex flex-col group transition-all duration-700 ${
                plan.accent 
                  ? 'bg-primary text-champagne shadow-[0_40px_80px_rgba(0,0,0,0.3)] scale-105 z-10 border border-accent/30' 
                  : 'bg-white border border-primary/5 text-primary hover:shadow-2xl'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                plan.accent ? 'bg-accent/10 border border-accent/20 text-accent shadow-[0_10px_20px_rgba(212,175,55,0.2)]' : 'bg-primary/5 text-primary/40'
              }`}>
                <plan.icon size={32} strokeWidth={1} />
              </div>
              
              <h2 className="font-serif text-4xl font-bold italic mb-2 tracking-tight">{plan.name}</h2>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-10 ${plan.accent ? 'text-accent/60' : 'text-primary/30'}`}>
                {plan.description}
              </p>

              <div className="mb-12">
                <span className="text-6xl font-serif font-black italic tracking-tighter">{plan.price}</span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ml-1 ${plan.accent ? 'text-white/20' : 'text-primary/10'}`}> / month</span>
              </div>

              <ul className="space-y-5 mb-14 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-4 text-sm font-medium tracking-tight">
                    <div className={`p-1 rounded-full ${plan.accent ? 'bg-accent/20 text-accent' : 'bg-green-50 text-green-500'}`}>
                        <Check size={14} strokeWidth={3} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleUpgrade(plan.name)}
                className={`w-full h-16 rounded-[24px] font-bold text-[11px] uppercase tracking-[0.3em] transition-all duration-500 ${
                plan.accent 
                  ? 'bg-accent text-primary hover:scale-[1.02] shadow-[0_20px_40px_rgba(212,175,55,0.2)] active:scale-95' 
                  : 'bg-primary/5 text-primary hover:bg-primary hover:text-white hover:shadow-xl active:scale-95'
              }`}>
                Deploy Node
              </button>
              
              {plan.accent && (
                <div className="absolute top-8 right-10">
                   <span className="px-4 py-1.5 bg-accent text-primary text-[8px] font-black uppercase tracking-widest rounded-full shadow-lg">CORE CHOICE</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <p className="text-primary/20 text-[10px] font-bold uppercase tracking-[0.4em]">All infrastructure upgrades include 24/7 priority node support.</p>
        </div>
      </div>
    </div>
  );
}
