import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Github, Chrome, ArrowRight, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';

export default function Login() {
  const { signInWithGoogle, user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-paper flex flex-col md:flex-row">
      <div className="flex-1 p-10 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white">
            <LayoutDashboard size={20} />
          </div>
          <span className="font-serif font-black text-xl tracking-tight">{APP_NAME}</span>
        </div>

        <div className="max-w-md">
          <h1 className="font-serif text-6xl font-black italic leading-[0.85] tracking-tighter mb-6">
            Everything starts with <span className="text-accent">one pulse.</span>
          </h1>
          <p className="text-primary/60 font-medium leading-relaxed mb-10">
            Join 5,000+ builders using Apex to ship faster, track better, and stay in the flow.
          </p>

          <Button 
            onClick={signInWithGoogle}
            className="w-full bg-primary text-white h-14 rounded-2xl font-bold text-lg gap-3 hover:scale-[1.02] transition-all"
          >
            <Chrome size={20} />
            Sign in with Google
          </Button>

          <div className="mt-4 flex gap-4">
            <Button variant="outline" className="flex-1 h-12 rounded-xl border-primary/10 gap-2 font-bold text-sm">
              <Github size={18} />
              GitHub
            </Button>
            <Button variant="outline" className="flex-1 h-12 rounded-xl border-primary/10 gap-2 font-bold text-sm">
              <ArrowRight size={18} />
              SSO
            </Button>
          </div>
        </div>

        <p className="text-xs text-primary/30 font-medium uppercase tracking-widest">
          &copy; 2026 {APP_NAME} Global Systems.
        </p>
      </div>

      <div className="flex-1 hidden md:block bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#F27D2655_0%,transparent_60%)]" />
        <div className="absolute inset-0 flex items-center justify-center p-20">
          <div className="relative">
            <div className="w-[500px] h-[500px] border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-white text-center">
                <p className="font-mono text-xs uppercase tracking-[0.5em] mb-4 text-accent">Active Integration</p>
                <p className="font-serif text-4xl italic font-bold">"Efficiency is the <br /> silent partner of magic."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
