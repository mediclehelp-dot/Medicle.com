// lib/supabase/server.js
//
// Server-side Supabase client factory for Next.js App Router.
//
// Unlike lib/supabase/client.js (a singleton for the browser), this is a
// FUNCTION that must be called fresh inside each server component, route
// handler, or server action that needs it — never cache or reuse the
// instance across requests, since it's bound to that request's cookies.
//
// Used by: app/auth/callback/route.js (file 4), to exchange a one-time
// auth code for a session and persist it via cookies.

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Make sure NEXT_PUBLIC_SUPABASE_URL ' +
    'and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local (see .env.local.example).'
  );
}

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // setAll can be called from a Server Component, where cookies
          // can't be written. Safe to ignore here — middleware (if you
          // add one later) handles refreshing the session in that case.
          // Our auth callback route below is a Route Handler, not a
          // Server Component, so writes there will succeed normally.
        }
      },
    },
  });
}