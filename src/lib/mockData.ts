import { UserProfile, ActivityItem, ProductItem } from '../types';

export const mockUser: UserProfile = {
  id: 'user_123',
  display_name: 'Alex Rivera',
  avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  onboarding_completed: false,
  premium_status: 'pro',
  created_at: new Date().toISOString(),
};

export const mockActivities: ActivityItem[] = [
  {
    id: 'act_1',
    user_id: 'user_123',
    type: 'milestone',
    title: 'Milestone Reached',
    description: 'You completed your first 10 tasks this week!',
    timestamp: new Date().toISOString(),
    read: false,
  },
  {
    id: 'act_2',
    user_id: 'user_123',
    type: 'update',
    title: 'Product Updated',
    description: 'The Analytics module now supports real-time exports.',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: true,
  },
  {
    id: 'act_3',
    user_id: 'user_123',
    type: 'alert',
    title: 'Security Alert',
    description: 'New login detected from Safari on macOS.',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    read: false,
  },
];

export const mockProducts: ProductItem[] = [
  {
    id: 'prod_1',
    name: 'Growth Tracker',
    description: 'Automated analytics for your rising startup.',
    price: 29,
    category: 'Analytics',
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
  },
  {
    id: 'prod_2',
    name: 'Neural Engine',
    description: 'AI-powered content generation for social media.',
    price: 49,
    category: 'AI',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
  },
  {
    id: 'prod_3',
    name: 'Asset Vault',
    description: 'Secure, encrypted storage for creative professionals.',
    price: 19,
    category: 'Storage',
    image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop',
  },
];
