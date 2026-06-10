import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Using localStorage fallback.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface User {
  id: string;
  username: string;
  email: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  content: string;
  duration: string;
  featured: boolean;
  author_id?: string;
  created_at: string;
  updated_at: string;
}

export interface GuideItem {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  content: string;
  duration: string;
  steps: number;
  author_id?: string;
  created_at: string;
  updated_at: string;
}
