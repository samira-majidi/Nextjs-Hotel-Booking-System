'use client'; // این فایل چون از Zustand استفاده میکنه کلاینت میمونه


import { useBookingStore } from '@/store/useBookingStore';

import BookingSummary from '../booking-summery/BookingSummary';
import CheckoutWidget from '../booking-summery/CheckoutWidget';

export default function ReservationClientWrapper() {
  const { roomId, checkIn, checkOut, _hasHydrated } = useBookingStore();

  if (!_hasHydrated) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Loading reservation details... ⏳
      </div>
    );
  }

  const missingFields: string[] = [];
  if (!roomId) missingFields.push('Room selection');
  if (!checkIn) missingFields.push('Check-in date');
  if (!checkOut) missingFields.push('Check-out date');

  if (missingFields.length > 0) {
    return (
      <div className="p-8 max-w-md mx-auto mt-8 border border-red-200 bg-red-50 rounded-xl shadow-sm text-center">
        {/* ... کدهای ارور فیلدهای ناموجود ... */}
      </div>
    );
  }

  return (
    <main className="relative z-10 flex-grow pt-3">
      <div className="max-w-[1400px] mx-auto px-8 h-full">
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-16 items-start h-full"> 
          <div className="w-full h-full flex items-center">
             <BookingSummary />
          </div>
          <div className="w-full h-full flex items-center">
            <CheckoutWidget />
          </div>
        </div>
      </div>
    </main>
  );
}
