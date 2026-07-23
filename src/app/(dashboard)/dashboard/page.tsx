// app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { fetchAmenities } from '@/entities/Amenities/Api/fetchAmenities';
import { Amenities } from '@/entities/Amenities/type/amenities';
import { fetchCitiesFromApi } from '@/entities/hotel/api/getCities';
import PriceManagementSection from '@/entities/pricing/ui/priceManagementSection';
import { getReservationsByHotel } from '@/entities/reservation/api/getReservationByHotelId';
import { fetchRoomsByHotelId } from '@/entities/room/Api/fetchRoomsByHotel';
import { fetchMyHotel } from '@/features/create-hotel/Api/fetchMyHotel';
import RoomSection from '@/features/create-room/ui/CreateRoomModal';
import ManageAmenitiesSection from '@/features/mangaeAmenities/ManageAmenitiesSection';
import { getServerUser } from '@/shared/utils/getServerUser';
import HotelProfileHeader from '@/widgets/dashboard/ui/DashboardHeader';
import { HotelManagementTabs } from '@/widgets/dashboard/ui/HotelManagementTabs';
import { ReservationList } from '@/widgets/dashboard/ui/reservationList';

interface DashboardPageProps {
  searchParams: { tab?: string };
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  // گرفتن تب فعال از URL (پیش‌فرض روی rooms)
  const params = await searchParams;
  const activeTab = params.tab || 'rooms';
  const user = await getServerUser();
  const cities = await fetchCitiesFromApi();

  if (!user) {
    redirect('/login');
  }

  const isOwner = user.role?.toLowerCase() === 'host' || user.role?.toLowerCase() === 'owner';

  let hotelData = null;
  let roomsData = null;
  let allAmenities = [];
  let reservationsData = []; // متغیر ذخیره رزروها

  if (isOwner) {
    hotelData = await fetchMyHotel(user.userId, user.token);

    if (!hotelData) {
      redirect('/dashboard/register-host');
    }

    if (hotelData?.data?.id) {
      [roomsData, allAmenities] = await Promise.all([
        fetchRoomsByHotelId(hotelData.data.id),
        fetchAmenities(),
      ]);

      // 👇 فچ کردن رزروها فقط در صورتی که تب فعال رزرو باشه (بهینه‌سازی عالی!)
      if (activeTab === 'reservation') {
        try {
          // ارسال token کاربر به عنوان آرگومان دوم برای احراز هویت در سمت سرور
          const res = await getReservationsByHotel(hotelData.data.id, user.token);
          // تنظیم داده‌ها (بسته به ساختار ریسپانس API ممکنه نیاز باشه این خط رو کاستوم کنی)
          reservationsData = res?.data || [];
        } catch (error) {
          console.error('Error fetching reservations:', error);
        }
      }
    }
  }
  console.log(roomsData);
  return (
    <div>
      {isOwner && hotelData ? (
        <div className="flex flex-col gap-4">
          <HotelProfileHeader hotel={hotelData.data} cities={cities} amenities={allAmenities} />

          <Suspense fallback={<div>Loading tabs...</div>}>
            <HotelManagementTabs />
          </Suspense>

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {activeTab === 'rooms' && (
              <section id="rooms" className="animate-in fade-in duration-500">
                <RoomSection hotelId={hotelData.data.id} rooms={roomsData?.data?.data || []} />
              </section>
            )}

            {activeTab === 'amenities' && (
              <section id="amenities" className="animate-in fade-in duration-500">
                <ManageAmenitiesSection
                  hotelId={hotelData.data.id}
                  amenities={allAmenities}
                  initialSelectedIds={
                    hotelData.data.amenities?.map((amenity: Amenities) => Number(amenity.id)) || []
                  }
                />
              </section>
            )}

            {activeTab === 'price' && (
              <section id="price" className="animate-in fade-in duration-500">
                {/* لیست اتاق‌ها رو به این کامپوننت جدید پاس می‌دیم */}
                <PriceManagementSection rooms={roomsData?.data?.data || []} />
              </section>
            )}

            {activeTab === 'reservation' && (
              <section id="reservation" className="animate-in fade-in duration-500">
                {/* 👇 پاس دادن دیتای فچ شده به کامپوننت */}
                <ReservationList reservations={reservationsData} />
              </section>
            )}
          </div>
        </div>
      ) : (
        <div>Hello {user.name}! Welcome to your dashboard.</div>
      )}
    </div>
  );
}
