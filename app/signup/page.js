'use client';

import { useRouter } from 'next/navigation';
import SignUpPage from '../auth/SignUpPage';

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

  const handleNavigate = (screen, params) => {
    const path = ROUTES[screen] ?? '/login';
    if (screen === 'verify-email' && params?.email) {
      router.push(`${path}?email=${encodeURIComponent(params.email)}`);
      return;
    }
    router.push(path);
  };

  return <SignUpPage onNavigate={handleNavigate} onAuthSuccess={() => {}} />;
}
