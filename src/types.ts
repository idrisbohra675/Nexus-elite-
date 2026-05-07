export interface UserProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  onboarding_completed: boolean;
  premium_status: 'free' | 'pro' | 'enterprise';
  created_at: string;
}

export interface ActivityItem {
  id: string;
  user_id: string;
  type: 'update' | 'milestone' | 'alert';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
}
