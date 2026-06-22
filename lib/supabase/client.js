// lib/supabase/client.js
//
// Single browser-side Supabase client instance, shared across the app.
// Import this wherever client-side code needs to talk to Supabase Auth
// (signIn, signUp, signOut, session checks, etc.) — never call
// createBrowserClient() anywhere else, to avoid duplicate auth listeners.
//
// This client reads the two NEXT_PUBLIC_ env vars defined in .env.local
// (see .env.local.example). If those are missing, Supabase will throw
// immediately and loudly rather than fail silently later.

import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Make sure NEXT_PUBLIC_SUPABASE_URL ' +
    'and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local (see .env.local.example).'
  );
}

export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);