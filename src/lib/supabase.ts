import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const ADMIN_EMAIL = 'montazaklimazenica@gmail.com';

export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  is_featured: boolean;
  created_at: string;
};

export type Inquiry = {
  id?: string;
  name: string;
  phone: string;
  service_category: string;
  message: string;
  ac_brand?: string | null;
};

export type Order = {
  id: string;
  user_id: string | null;
  name: string;
  phone: string;
  address: string;
  city: string;
  service_category: string;
  ac_brand: string | null;
  ac_model: string | null;
  ac_price: number | null;
  message: string;
  status: string;
  created_at: string;
};
