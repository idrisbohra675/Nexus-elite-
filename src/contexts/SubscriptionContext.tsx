import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useAuth } from './AuthContext';

interface SubscriptionContextType {
  isPremium: boolean;
  upgrade: (plan: 'pro' | 'enterprise') => Promise<void>;
  restore: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [isPremiumOverride, setIsPremiumOverride] = useState<boolean | null>(null);

  const isPremium = isPremiumOverride !== null 
    ? isPremiumOverride 
    : user?.premium_status === 'pro' || user?.premium_status === 'enterprise';

  const upgrade = useCallback(async (plan: 'pro' | 'enterprise') => {
    console.log(`Upgrading to ${plan}...`);
    // In a real app, this would trigger RevenueCat/Stripe/Supabase update
    setIsPremiumOverride(true);
  }, []);

  const restore = useCallback(async () => {
    console.log('Restoring purchases...');
  }, []);

  const value = useMemo(() => ({ isPremium, upgrade, restore }), [isPremium, upgrade, restore]);

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}
