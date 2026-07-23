export const dynamic = 'force-dynamic'; // 👈 این خط رو اضافه کن

import Link from 'next/link';

import { fetchMyHotel } from '@/features/create-hotel/Api/fetchMyHotel';
import Logo from '@/shared/ui/Logo';
import { getServerUser } from '@/shared/utils/getServerUser';

import AuthButton from './AuthButton';

export default async function Navigation() {
  let hasHotel = false;
  let isOwner = false;

  const user = await getServerUser();
  // ۲. بررسی وضعیت هتل اگه کاربر Owner بود
  if (user) {
    isOwner = user.role?.toLowerCase() === 'host';
    if (isOwner) {
      const hotelData = await fetchMyHotel(user.userId, user.token);
      hasHotel = !!hotelData;
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Logo />

          <ul className="hidden lg:flex gap-8 items-center text-gray-600 font-medium">
            <li className="hover:text-blue-600 transition-colors">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-blue-600 transition-colors">
              <Link href="/about" prefetch={false}>
                About Us
              </Link>
            </li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer">Destinations</li>
            <li className="hover:text-blue-600 transition-colors cursor-pointer">
              {isOwner && hasHotel ? (
                <Link href="/dashboard" prefetch={false}>
                  My Dashboard
                </Link>
              ) : (
                <Link href="/dashboard/register-host" prefetch={false}>
                  Add your property
                </Link>
              )}
            </li>
          </ul>

          <AuthButton />
        </div>
      </div>
    </nav>
  );
}
