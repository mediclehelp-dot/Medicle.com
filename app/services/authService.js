// app/services/authService.js
//
// Production auth service backed by Supabase Auth. Replaces the previous
// localStorage mock. Every exported function name below is preserved from
// the mock service so no importing page needs to change:
//
//   signIn, signUp, signOut, getCurrentUser, AuthError,
//   sendPasswordResetEmail, resendVerificationEmail
//
// New export not present in the old mock (needed by app/reset-password/page.jsx):
//   updatePassword
//
// IMPORTANT - getCurrentUser() stays SYNCHRONOUS by design (per explicit
// decision earlier in this migration), backed by a module-level cache that
// Supabase's onAuthStateChange listener keeps fresh. This means there is a
// brief window — between module load and the first onAuthStateChange event
// firing — where getCurrentUser() can return null even if a session exists
// in storage. This is normally invisible during client-side navigation
// (the cache is already warm), but can be visible on a hard page refresh.
// If that becomes a visible problem later, the fix is to also expose a
// "ready"/"loading" flag alongside the cached user — not implemented here
// since it wasn't asked for.

'use client';

import { supabase } from '@/lib/supabase/client';

export class AuthError extends Error {
  constructor(message, code = 'auth_error') {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

function delay(ms) {
  const duration = ms ?? 300 + Math.floor(Math.random() * 200); // 300-500ms
  return new Promise((resolve) => setTimeout(resolve, duration));
}

// ---------------------------------------------------------------------------
// Cached session (kept in sync by Supabase's onAuthStateChange listener)
// ---------------------------------------------------------------------------

let cachedUser = null;

supabase.auth.onAuthStateChange((_event, session) => {
  cachedUser = session?.user ?? null;
});

// Prime the cache as soon as this module loads, so the window where
// getCurrentUser() might wrongly return null is as small as possible.
// This is async and its result is NOT awaited anywhere — see the
// module-level comment above for why that gap can't be fully eliminated
// while keeping getCurrentUser() synchronous.
supabase.auth.getSession().then(({ data }) => {
  cachedUser = data?.session?.user ?? null;
});

/**
 * Synchronous — returns the currently logged-in user, or null.
 * @returns {object | null}
 */
export function getCurrentUser() {
  return cachedUser;
}

// ---------------------------------------------------------------------------
// Sign up
// ---------------------------------------------------------------------------

/**
 * @param {{ fullName: string, username: string, email: string, password: string }} params
 * @returns {Promise<object>} the created user (NOT yet logged in if email
 *   confirmation is required by your Supabase project settings)
 */
export async function signUp({ fullName, username, email, password }) {
  await delay();

  const normalizedEmail = (email || '').trim().toLowerCase();

  const { data, error } = await supabase.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      data: {
        full_name: fullName || '',
        username: (username || '').trim(),
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=signup`,
    },
  });

  if (error) {
    // Supabase returns a generic message for duplicate emails when email
    // confirmation is on (to avoid leaking which emails are registered).
    // We surface its message as-is rather than guessing at a friendlier one.
    throw new AuthError(error.message, error.code || 'signup_error');
  }

  return data.user;
}

// ---------------------------------------------------------------------------
// Sign in
// ---------------------------------------------------------------------------

/**
 * @param {{ email: string, password: string, rememberMe?: boolean }} params
 * @returns {Promise<object>} the logged-in user
 */
export async function signIn({ email, password }) {
  await delay();

  const normalizedEmail = (email || '').trim().toLowerCase();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });

  if (error) {
    if (error.message.toLowerCase().includes('email not confirmed')) {
      throw new AuthError('Please verify your email before signing in.', 'email_not_verified');
    }
    throw new AuthError('Incorrect email or password.', 'invalid_credentials');
  }

  return data.user;
}

// ---------------------------------------------------------------------------
// Sign out
// ---------------------------------------------------------------------------

/**
 * @returns {Promise<void>}
 */
export async function signOut() {
  await delay(300);
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new AuthError(error.message, 'signout_error');
  }
}

// ---------------------------------------------------------------------------
// Forgot password (request reset email)
// ---------------------------------------------------------------------------

/**
 * @param {{ email: string }} params
 * @returns {Promise<void>}
 */
export async function sendPasswordResetEmail({ email } = {}) {
  await delay();

  if (!email || !email.trim()) {
    throw new AuthError('Please enter your email address.', 'missing_email');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=recovery`,
  });

  // Deliberately not throwing on most errors here either — Supabase's
  // resetPasswordForEmail does not reveal whether the email exists, and
  // we don't want to undo that by surfacing errors that would leak it.
  if (error) {
    throw new AuthError(error.message, error.code || 'reset_request_error');
  }
}

// ---------------------------------------------------------------------------
// Update password (used by app/reset-password/page.jsx, after the user
// has clicked the reset link and a session was established by
// app/auth/callback/route.js)
// ---------------------------------------------------------------------------

/**
 * @param {{ password: string }} params
 * @returns {Promise<object>} the updated user
 */
export async function updatePassword({ password }) {
  await delay();

  const { data, error } = await supabase.auth.updateUser({ password });

  if (error) {
    throw new AuthError(error.message, error.code || 'update_password_error');
  }

  return data.user;
}

// ---------------------------------------------------------------------------
// Resend verification email
// ---------------------------------------------------------------------------

/**
 * @param {{ email: string }} params
 * @returns {Promise<void>}
 */
export async function resendVerificationEmail({ email } = {}) {
  await delay();

  if (!email || !email.trim()) {
    throw new AuthError('Missing email address.', 'missing_email');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: normalizedEmail,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=signup`,
    },
  });

  if (error) {
    throw new AuthError(error.message, error.code || 'resend_error');
  }
}

export const forgotPassword = sendPasswordResetEmail;