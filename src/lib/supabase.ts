import { createClient } from '@supabase/supabase-js';

// 👇 GANTI 2 BARIS INI PAKE PUNYA KAMU 
const supabaseUrl = 'https://thghxkjhigytbiwnnkvg.supabase.co';
const supabaseAnonKey = 'sb_publishable_xNge1iOPCNlLcDbt5wmtuQ_KIzkKAQ3';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);