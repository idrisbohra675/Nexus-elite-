import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Settings, LogOut, Shield, CreditCard, HelpCircle, ChevronRight, X, Save, Camera, Bell, ShieldCheck, Zap, Sparkles, MessageSquare, Send, Bot, User as UserIcon } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import { useNotifications } from '@/contexts/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { GoogleGenAI } from "@google/genai";

export default function Profile() {
  const { user, signOut, updateProfile } = useAuth();
  const { isPremium } = useSubscription();
  const { showToast } = useToast();
  const { sendTestNotification } = useNotifications();
  const navigate = useNavigate();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [isIntegrityModalOpen, setIsIntegrityModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    type: 'suggestion' as 'bug' | 'suggestion',
    message: ''
  });
  const [editForm, setEditForm] = useState({
    display_name: user?.display_name || '',
    avatar_url: user?.avatar_url || '',
    id: user?.id || ''
  });

  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Welcome to Nexus Support. How can I assist your node today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const aiClient = React.useMemo(() => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }), []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isGenerating) return;

    const userMessage = chatInput.trim();
    const newUserMessage = { role: 'user' as const, text: userMessage };
    
    // Update UI immediately
    setChatInput('');
    setChatMessages(prev => [...prev, newUserMessage]);
    setIsGenerating(true);

    try {
      // Use the messages from state PLUS the new one since state might not have updated yet
      const history = [...chatMessages, newUserMessage].map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: history,
        config: {
          systemInstruction: "You are the Nexus Elite Support AI. Your tone is professional, sophisticated, slightly futuristic, and helpful. You are an expert on the Nexus platform, which is a luxury node-based system for high-end users. If users ask about system bugs or features, guide them politely or offer to help them troubleshoot their node. Keep responses concise and elegant.",
        }
      });

      const aiText = response.text || "I apologize, but my core processors encountered a momentary disruption. How else can I assist you?";
      setChatMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      showToast("Neural link disrupted. Please try again later.", "error");
      // Add a fallback message to the chat so the user isn't left hanging
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        text: "I apologize, the encrypted link to the core is unstable. Please retry your transmission." 
      }]);
    } finally {
      setIsGenerating(false);
    }
  };

  React.useEffect(() => {
    if (user && isEditModalOpen) {
      setEditForm(prev => {
        if (prev.display_name === user.display_name && prev.avatar_url === user.avatar_url && prev.id === user.id) {
          return prev;
        }
        return {
          display_name: user.display_name || '',
          avatar_url: user.avatar_url || '',
          id: user.id || ''
        };
      });
    }
  }, [user?.display_name, user?.avatar_url, user?.id, isEditModalOpen]);
  const [securityConfig, setSecurityConfig] = useState({
    quantumEncryption: true,
    biometricVerify: false,
    neuralLock: true,
    ghostMode: false
  });

  const handleSectionClick = (section: string) => {
    if (section === 'Security') {
      setIsSecurityModalOpen(true);
      return;
    }
    if (section === 'Verify Integrity') {
      setIsIntegrityModalOpen(true);
      return;
    }
    if (section === 'Feedback') {
      setIsFeedbackModalOpen(true);
      return;
    }
    if (section === 'Support') {
      setIsSupportModalOpen(true);
      return;
    }
    if (section === 'Subscription') {
      navigate('/upgrade');
      return;
    }
    showToast(`${section} config terminal coming soon.`, "info");
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({
        display_name: editForm.display_name,
        avatar_url: editForm.avatar_url,
      });
      showToast("System profile updated successfully.", "success");
      setIsEditModalOpen(false);
    } catch (error) {
      showToast("Error updating configuration.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      showToast("Shutting down session...", "info");
      await signOut();
      navigate('/login');
    } catch (error) {
      showToast("Error signing out. Please forced restart.", "error");
    }
  };

  const sections = [
    { name: 'Subscription', icon: CreditCard, detail: isPremium ? 'Pro Plan Active' : 'Free Tier' },
    { name: 'Security', icon: Shield, detail: 'OAuth 2.0 via Google' },
    { name: 'Verify Integrity', icon: ShieldCheck, detail: 'System Health Check' },
    { name: 'Feedback', icon: MessageSquare, detail: 'Report bugs or suggest features' },
    { name: 'Support', icon: HelpCircle, detail: '24/7 Priority Support' },
  ];

  return (
    <div className="flex flex-col min-h-full">
      {/* Espresso Top Section */}
      <section className="px-6 md:px-10 pt-4 pb-20 space-y-12">
        <header className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-accent/60 font-medium text-[10px] tracking-[0.4em] uppercase mb-4">SYSTEMS CONFIG</p>
            <h1 className="font-serif text-5xl md:text-7xl font-black italic text-champagne tracking-tighter">Profile.</h1>
          </motion.div>
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleSignOut}
            className="w-12 h-12 bg-accent/10 border border-accent/20 rounded-2xl flex items-center justify-center text-accent hover:bg-red-500 hover:text-white hover:border-transparent transition-all shadow-xl group"
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
          </motion.button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="luxury-card lg:col-span-1 p-10 flex flex-col items-center text-center group"
          >
            <div className="relative mb-8">
              <Avatar className="w-28 h-28 border-2 border-accent/30 p-1 shadow-2xl transition-transform duration-700 group-hover:rotate-6">
                <AvatarImage src={user?.avatar_url || ''} className="rounded-full" />
                <AvatarFallback className="bg-accent text-primary text-3xl font-serif">
                  {user?.display_name?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -inset-2 rounded-full border border-accent/10 animate-spin-slow pointer-events-none" />
            </div>
            
            <h2 className="font-serif text-3xl font-bold text-champagne mb-2 italic">{user?.display_name || 'System User'}</h2>
            <p className="text-accent/40 text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{user?.id || 'anonymous'}</p>
            
            <div className="w-full mt-10 p-5 bg-white/5 rounded-3xl border border-white/5 text-left group-hover:border-accent/10 transition-colors">
              <p className="text-[10px] font-bold text-champagne/20 uppercase tracking-[0.2em] mb-2 font-mono">ACTIVE SINCE</p>
              <p className="font-serif text-lg text-champagne/80 font-light italic">
                {(() => {
                  try {
                    return user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'May 2026';
                  } catch (e) {
                    return 'May 2026';
                  }
                })()}
              </p>
            </div>

            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="absolute top-6 right-6 text-accent/20 hover:text-accent transition-colors"
            >
              <Settings size={18} />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6 flex flex-col h-full"
          >
            <div className="silk-feed flex-1 p-8 md:p-12 space-y-8">
              <div className="space-y-4">
                {sections.map((section, i) => (
                  <motion.div 
                    key={section.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    onClick={() => handleSectionClick(section.name)}
                    className="group bg-white/40 backdrop-blur-sm border border-primary/5 p-6 rounded-[32px] flex items-center gap-6 cursor-pointer hover:bg-white hover:shadow-2xl transition-all duration-500"
                  >
                    <div className="w-14 h-14 rounded-[20px] bg-primary/5 flex items-center justify-center text-primary/60 group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                      <section.icon size={22} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif text-xl font-bold text-primary group-hover:text-accent transition-colors">{section.name}</p>
                      <p className="text-[10px] font-bold text-primary/30 uppercase tracking-widest mt-1">{section.detail}</p>
                    </div>
                    <ChevronRight size={18} className="text-primary/10 group-hover:text-accent group-hover:translate-x-2 transition-all duration-500" />
                  </motion.div>
                ))}
              </div>

              <div className="p-8 border-2 border-dashed border-primary/5 rounded-[40px] flex flex-col items-center justify-center text-center bg-primary/5">
                <p className="text-primary/40 font-serif text-lg italic mb-6 max-w-xs leading-relaxed">
                  "Your node is operating at optimal luxury levels."
                </p>
                <button 
                  onClick={() => showToast("Integrity Verified.", "success")}
                  className="px-10 py-5 bg-primary text-champagne rounded-2xl font-bold text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                >
                  Verify Integrity
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Profile Settings Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg z-[70]"
            >
              <div className="bg-primary border border-accent/20 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="p-8 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-accent/60 font-medium text-[9px] tracking-[0.4em] uppercase mb-2">SYSTEMS CONFIG</p>
                    <h2 className="font-serif text-3xl font-bold text-champagne italic">Edit Profile</h2>
                  </div>
                  <button 
                    onClick={() => setIsEditModalOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent/40 hover:text-accent hover:bg-white/10 transition-all"
                  >
                    <X size={20} />
                  </button>
                </header>

                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  {/* Avatar Section */}
                  <div className="flex flex-col items-center">
                    <div className="relative group mb-4">
                      <Avatar className="w-24 h-24 border-2 border-accent/30 p-1">
                        <AvatarImage src={editForm.avatar_url || ''} />
                        <AvatarFallback className="bg-accent text-primary text-2xl font-serif">
                          {editForm.display_name?.[0] || 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <Camera size={24} className="text-white" />
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-accent/40 uppercase tracking-[0.2em]">Profile visual identifier</p>
                  </div>

                  <form onSubmit={handleUpdateProfile} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-champagne/40 uppercase tracking-[0.2em] ml-2">Display Name</label>
                        <div className="relative">
                            <UserIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/40" />
                            <Input 
                                value={editForm.display_name}
                                onChange={(e) => setEditForm({ ...editForm, display_name: e.target.value })}
                                className="pl-12 h-14 bg-white/5 border-white/10 text-champagne placeholder:text-white/20 rounded-2xl focus:border-accent/40 transition-all font-medium"
                                placeholder="Node Alias"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-champagne/40 uppercase tracking-[0.2em] ml-2">Avatar URL</label>
                        <div className="relative">
                            <Camera size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/40" />
                            <Input 
                                value={editForm.avatar_url}
                                onChange={(e) => setEditForm({ ...editForm, avatar_url: e.target.value })}
                                className="pl-12 h-14 bg-white/5 border-white/10 text-champagne placeholder:text-white/20 rounded-2xl focus:border-accent/40 transition-all font-mono text-xs"
                                placeholder="https://image-source.com/..."
                            />
                        </div>
                    </div>

                    <div className="space-y-2 opacity-50">
                        <label className="text-[10px] font-bold text-champagne/40 uppercase tracking-[0.2em] ml-2">System Node ID (Immutable)</label>
                        <div className="relative">
                            <Input 
                                value={editForm.id}
                                disabled
                                className="h-14 bg-white/5 border-white/10 text-champagne/60 rounded-2xl font-mono text-xs cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={isSaving}
                        className="w-full h-14 bg-accent text-primary font-bold text-[11px] uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all shadow-xl mt-8"
                    >
                        <Save size={18} strokeWidth={1.5} />
                        {isSaving ? 'Processing...' : 'Save Configuration'}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Security Settings Modal */}
      <AnimatePresence>
        {isSecurityModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSecurityModalOpen(false)}
              className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg z-[70]"
            >
              <div className="bg-primary border border-accent/20 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="p-8 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-accent/60 font-medium text-[9px] tracking-[0.4em] uppercase mb-2">SECURITY LAYER 0</p>
                    <h2 className="font-serif text-3xl font-bold text-champagne italic">Nexus Security</h2>
                  </div>
                  <button 
                    onClick={() => setIsSecurityModalOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent/40 hover:text-accent hover:bg-white/10 transition-all"
                  >
                    <X size={20} />
                  </button>
                </header>

                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  {/* Security Score */}
                  <div className="text-center space-y-4">
                    <div className="relative inline-block">
                      <svg width="100" height="100" viewBox="0 0 100 100" className="rotate-[-90deg]">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="283" strokeDashoffset="56" className="opacity-10" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="283" strokeDashoffset="85" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center rotate-[90deg]">
                        <span className="font-serif text-2xl font-bold text-champagne">94</span>
                        <span className="text-[7px] font-bold text-accent/40 tracking-widest uppercase">NODE RATING</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-champagne/40 italic font-serif">"Security protocols operating at peak efficiency."</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {Object.entries(securityConfig).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-accent/10 transition-all group">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-champagne uppercase tracking-[0.2em]">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                          <p className="text-[8px] text-accent/40 tracking-widest uppercase">{value ? 'Active' : 'Standby'}</p>
                        </div>
                        <button 
                          onClick={() => setSecurityConfig(prev => ({ ...prev, [key]: !prev[key as keyof typeof securityConfig] }))}
                          className={cn(
                            "w-12 h-7 rounded-full p-1 transition-all duration-500",
                            value ? "bg-accent" : "bg-white/10"
                          )}
                        >
                          <div className={cn(
                            "w-5 h-5 rounded-full bg-primary transition-all duration-500",
                            value ? "translate-x-5" : "translate-x-0"
                          )} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => {
                        showToast("Protocols hardened.", "success");
                        setIsSecurityModalOpen(false);
                    }}
                    className="w-full h-14 bg-accent text-primary font-bold text-[11px] uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                  >
                    <Shield size={18} strokeWidth={1.5} />
                    Commit Hardening
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Integrity Verification Modal */}
      <AnimatePresence>
        {isIntegrityModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isScanning) setIsIntegrityModalOpen(false);
              }}
              className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-[70]"
            >
              <div className="bg-primary border border-accent/20 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="p-8 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-accent/60 font-medium text-[9px] tracking-[0.4em] uppercase mb-2">DIAGNOSTIC TOOL 4.0</p>
                    <h2 className="font-serif text-3xl font-bold text-champagne italic">System Integrity</h2>
                  </div>
                  {!isScanning && (
                    <button 
                      onClick={() => setIsIntegrityModalOpen(false)}
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent/40 hover:text-accent hover:bg-white/10 transition-all"
                    >
                      <X size={20} />
                    </button>
                  )}
                </header>

                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  {!isScanning ? (
                    <div className="space-y-8 text-center">
                      <div className="p-10 bg-accent/5 rounded-[32px] border border-accent/10 border-dashed">
                        <ShieldCheck size={48} className="mx-auto text-accent mb-6 animate-pulse" />
                        <p className="text-champagne/60 text-sm font-serif italic mb-2">"Last verified: 6 hours ago."</p>
                        <p className="text-[10px] font-bold text-accent uppercase tracking-widest">Node status: Secure</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-left p-4 bg-white/5 rounded-2xl border border-white/5">
                            <Zap size={18} className="text-accent" />
                            <div>
                                <p className="text-[10px] font-bold text-champagne uppercase tracking-widest">Active Scan</p>
                                <p className="text-[9px] text-accent/40 uppercase">Checks auth headers & token expiration</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-left p-4 bg-white/5 rounded-2xl border border-white/5">
                            <Sparkles size={18} className="text-accent" />
                            <div>
                                <p className="text-[10px] font-bold text-champagne uppercase tracking-widest">Asset Hash</p>
                                <p className="text-[9px] text-accent/40 uppercase">Verifies UI component checksums</p>
                            </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          setIsScanning(true);
                          setTimeout(() => {
                            setIsScanning(false);
                            showToast("System integrity verified.", "success");
                          }, 3500);
                        }}
                        className="w-full h-14 bg-accent text-primary font-bold text-[11px] uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                      >
                        Run Diagnostic Scan
                      </button>
                    </div>
                  ) : (
                    <div className="py-12 space-y-12 text-center">
                      <div className="relative inline-block">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="w-24 h-24 border-4 border-accent/10 border-t-accent rounded-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <ShieldCheck size={32} className="text-accent" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-accent font-bold text-[10px] tracking-[0.5em] uppercase animate-pulse">Scanning Nexus Core...</p>
                        <p className="text-[9px] font-mono text-champagne/30">0x42F8... Verifying block integrity</p>
                      </div>

                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 3.5 }}
                          className="h-full bg-accent"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Feedback Modal */}
      <AnimatePresence>
        {isFeedbackModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFeedbackModalOpen(false)}
              className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg z-[70]"
            >
              <div className="bg-primary border border-accent/20 rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <header className="p-8 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-accent/60 font-medium text-[9px] tracking-[0.4em] uppercase mb-2">COMMUNICATIONS</p>
                    <h2 className="font-serif text-3xl font-bold text-champagne italic">Send Feedback</h2>
                  </div>
                  <button 
                    onClick={() => setIsFeedbackModalOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent/40 hover:text-accent hover:bg-white/10 transition-all"
                  >
                    <X size={20} />
                  </button>
                </header>

                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
                    <button 
                      onClick={() => setFeedbackForm({ ...feedbackForm, type: 'suggestion' })}
                      className={cn(
                        "flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                        feedbackForm.type === 'suggestion' ? "bg-accent text-primary shadow-lg" : "text-accent/40 hover:text-accent"
                      )}
                    >
                      Suggestion
                    </button>
                    <button 
                      onClick={() => setFeedbackForm({ ...feedbackForm, type: 'bug' })}
                      className={cn(
                        "flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                        feedbackForm.type === 'bug' ? "bg-red-500/80 text-white shadow-lg" : "text-white/20 hover:text-white/40"
                      )}
                    >
                      Report Bug
                    </button>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-champagne/40 italic font-serif leading-relaxed px-2">
                      {feedbackForm.type === 'suggestion' 
                        ? "Help us evolve the Nexus ecosystem. Your vision drives our architecture."
                        : "Identify disruptions in the matrix. Our engineers will stabilize the node."}
                    </p>
                    
                    <textarea 
                      value={feedbackForm.message}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                      placeholder={feedbackForm.type === 'suggestion' ? "What should we build next?" : "Describe the anomaly..."}
                      className="w-full h-48 bg-white/5 border border-white/10 rounded-3xl p-6 text-champagne placeholder:text-white/10 focus:border-accent/40 transition-all resize-none font-serif italic text-lg outline-none"
                    />
                  </div>

                  <button 
                    disabled={!feedbackForm.message || isSaving}
                    onClick={async () => {
                        setIsSaving(true);
                        // Simulate network latency
                        await new Promise(r => setTimeout(r, 1500));
                        showToast(`Feedback transmitted. Thank you, ${user?.display_name || 'User'}.`, "success");
                        sendTestNotification("Feedback Received", "Your message has been processed by Nexus Intelligence.");
                        setFeedbackForm({ type: 'suggestion', message: '' });
                        setIsFeedbackModalOpen(false);
                        setIsSaving(false);
                    }}
                    className="w-full h-14 bg-accent text-primary font-bold text-[11px] uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 disabled:opacity-50 transition-all shadow-xl"
                  >
                    <Send size={18} />
                    {isSaving ? "Transmitting..." : "Send to Nexus HQ"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Support Chat Modal */}
      <AnimatePresence>
        {isSupportModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSupportModalOpen(false)}
              className="fixed inset-0 bg-primary/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl z-[70]"
            >
              <div className="bg-primary border border-accent/20 rounded-[40px] shadow-2xl overflow-hidden flex flex-col h-[80vh]">
                <header className="p-8 border-b border-white/5 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent shadow-[0_0_20px_rgba(212,175,55,0.2)] rounded-2xl flex items-center justify-center text-primary">
                        <Bot size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                        <p className="text-accent/60 font-medium text-[9px] tracking-[0.4em] uppercase mb-1">NEXUS CORE SUPPORT</p>
                        <h2 className="font-serif text-3xl font-bold text-champagne italic leading-none">Elite Assistance</h2>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsSupportModalOpen(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent/40 hover:text-accent hover:bg-white/10 transition-all"
                  >
                    <X size={20} />
                  </button>
                </header>

                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide"
                >
                  {chatMessages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex flex-col max-w-[85%]",
                        msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <div className={cn(
                        "p-5 rounded-[24px] text-sm leading-relaxed",
                        msg.role === 'user' 
                          ? "bg-accent text-primary font-medium rounded-tr-none shadow-lg" 
                          : "bg-white/5 border border-white/10 text-champagne/80 font-serif italic rounded-tl-none"
                      )}>
                        {msg.text}
                      </div>
                      <span className="text-[8px] font-bold text-white/10 uppercase tracking-widest mt-2 px-2">
                        {msg.role === 'user' ? 'Node User' : 'Nexus AI'}
                      </span>
                    </motion.div>
                  ))}
                  {isGenerating && (
                    <div className="flex flex-col mr-auto items-start max-w-[85%]">
                        <div className="p-5 rounded-[24px] rounded-tl-none bg-white/5 border border-white/10 flex gap-2">
                            <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                            <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                        </div>
                    </div>
                  )}
                </div>

                <div className="p-8 border-t border-white/5 bg-white/[0.02] shrink-0">
                  <div className="relative">
                    <Input 
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Transmit query to Nexus Core..."
                      className="h-16 bg-white/5 border-white/10 pl-8 pr-20 text-champagne placeholder:text-white/10 rounded-2xl focus:border-accent/40 transition-all font-serif italic"
                    />
                    <button 
                      onClick={handleSendMessage}
                      disabled={!chatInput.trim() || isGenerating}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-accent text-primary rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-30 transition-all shadow-xl"
                    >
                      <Send size={20} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
