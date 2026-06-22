// app/auth/callback/route.js
//
// Route Handler for Supabase's PKCE auth callback. This is the exact URL
// that email verification links and password reset links redirect to.
// It must be registered in the Supabase dashboard under
// Authentication → URL Configuration → Redirect URLs, or the links will
// fail with a "redirect URL not allowed" error.
//
// Flow:
//   1. User clicks a link in an email Supabase sent.
//   2. Supabase redirects their browser to:
//        https://yourapp.com/auth/callback?code=...&type=signup|recovery
//   3. This route exchanges that one-time code for a real session
//      (writing it into cookies via the server client).
//   4. This route redirects the browser onward:
//        - type=recovery  -> /reset-password (user sets a new password)
//        - anything else  -> / (homepage, now logged in + verified)

import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const type = searchParams.get('type');

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      // Code was invalid, expired, or already used. Send the user
      // somewhere that can show a clear error rather than a blank page.
      return NextResponse.redirect(
        `${origin}/login?error=${encodeURIComponent(error.message)}`
      );
    }
  }

  if (type === 'recovery') {
    return NextResponse.redirect(`${origin}/reset-password`);
  }

  return NextResponse.redirect(`${origin}/`);
}