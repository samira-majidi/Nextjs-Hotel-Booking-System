'use client';

import Link from 'next/link';
import { usePathname,useSearchParams } from 'next/navigation';

const TABS = [
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'price', label: 'Rule Pricing' },
  { id: 'reservation', label: 'Reservations' },
];

export function HotelManagementTabs() {
  const searchParams = useSearchParams();
  const pathname = usePathname(); // 👈 گرفتن مسیر فعلی
  const activeTab = searchParams.get('tab') || 'rooms';

  // 👈 این تابع URL دقیق رو با پارامترهای جدید می‌سازه
  const createQueryString = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    return params.toString();
  };

  return (
    <div className="sticky top-0 z-40 w-full bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav 
          className="flex space-x-6 md:space-x-12 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
          aria-label="Tabs"
        >
          {TABS.map((tab) => (
            <Link
              key={tab.id}
              // 👇 استفاده از مسیر کامل + پارامتر جدید
              href={pathname + '?' + createQueryString('tab', tab.id)}
              scroll={false} // 👈 جلوگیری از پرش صفحه به بالا موقع تغییر تب
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
