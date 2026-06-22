'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import EmailVerificationPage from '../auth/EmailVerificationPage';

const ROUTES = {
  login: '/login',
  'sign-up': '/signup',
  'forgot-password': '/forgot-password',
  'verify-email': '/verify-email',
  home: '/',
  dashboard: '/dashboard',
};

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') ?? '';

  const handleNavigate = (screen, params) => {
    const path = ROUTES[screen] ?? '/login';
    if (screen === 'verify-email' && params?.email) {
      router.push(`${path}?email=${encodeURIComponent(params.email)}`);
      return;
    }
    router.push(path);
  };

  return <EmailVerificationPage email={email} onNavigate={handleNavigate} />;
}
