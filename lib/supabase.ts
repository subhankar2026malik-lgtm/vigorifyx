import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  bio: string | null;
  stock_price: number;
  created_at?: string;
};

export type Skill = {
  id: string;
  user_id: string;
  skill_name: string;
  created_at?: string;
};
