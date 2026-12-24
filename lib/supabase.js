import 'server-only'; // build fails if a client component ever imports this file
import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

export const configured = Boolean(url && key);
export const site = {
  name: 'Wakt',
  play: process.env.PLAY_URL || '',
  email: process.env.CONTACT_EMAIL || '',
};

export const serverClient = () =>
  createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });

// One lookup per request, shared by the page and its link preview metadata
export const getShared = cache(async (token) => {
  if (!configured) return { error: 'config' };
  if (!/^[a-f0-9]{20}$/.test(token)) return { error: 'invalid' };
  try {
    const { data, error } = await serverClient().rpc('get_shared_schedule', { p_token: token });
    if (error) return { error: 'server' };
    if (!data) return { error: 'gone' };
    return { data };
  } catch (e) {
    return { error: 'server' };
  }
});
