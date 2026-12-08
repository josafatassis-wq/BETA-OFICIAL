import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabaseConfigured = Boolean(url && anonKey);
export const supabase = supabaseConfigured ? createClient(url, anonKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
}) : null;

export async function submitLead(table, payload) {
  if (!supabaseConfigured) throw new Error('O formulário ainda não está ligado à base de dados. Configure as variáveis Supabase no Vercel.');
  const { error } = await supabase.from(table).insert(payload);
  if (error) throw error;
}
