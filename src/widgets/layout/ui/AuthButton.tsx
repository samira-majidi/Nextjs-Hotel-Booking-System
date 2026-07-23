'use client';

import Link from 'next/link';

import { useAuthStore } from '@/entities/session/useAuthStore';

export default function AuthButton() {
  const { isAuthenticated } = useAuthStore();

  return isAuthenticated ? (
    <Link
      href="/my-reservations"
      prefetch={false}
      className="px-6 py-2.5 rounded-full text-white font-semibold bg-blue-600 hover:bg-blue-700 transition-all duration-300"
    >
      My Reservations
    </Link>
  ) : (
    <Link
      href="/sign-in"
      prefetch={false}
      className="px-6 py-2.5 rounded-full text-white font-semibold bg-blue-600 hover:bg-blue-700 transition-all duration-300"
    >
      Sign In
    </Link>
  );
}
