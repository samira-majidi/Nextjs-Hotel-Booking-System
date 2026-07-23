import { redirect } from 'next/navigation';

import { fetchCitiesFromApi } from '@/entities/hotel/api/getCities';
import { fetchMyHotel } from '@/features/create-hotel/Api/fetchMyHotel';
import { getServerUser } from '@/shared/utils/getServerUser';
import RegisterHostClient from '@/widgets/register-host/ui/RegisterHostClient';

export default async function RegisterHostPage() {
  // گرفتن کاربر (فقط یک بار کافیه)
  const user = await getServerUser();

  let isOwner = false;
  let hasHotel = false;

  // ۱. بررسی نقش و وضعیت هتل
  if (user) {
    isOwner = user.role?.toLowerCase() === 'host' || user.role?.toLowerCase() === 'owner';
    if (isOwner) {
      // پاس دادن userId و token برای گرفتن اطلاعات هتل
      const hotelData = await fetchMyHotel(user.userId, user.token);
      hasHotel = !!hotelData;
    }
  }

  // ۲. شرط اول: اگه هاست بود و هتل هم داشت -> مستقیم به داشبورد
  if (isOwner && hasHotel) {
    redirect('/dashboard');
  }

  // ۳. گرفتن لیست شهرها (حتما باید داخل خود فانکشن کامپوننت await بشه)
  const cities = await fetchCitiesFromApi();

  // ۴. تعیین مرحله اولیه لاگین
  const initialStep = isOwner ? 'hotel' : 'register';

  return (
    <RegisterHostClient cities={cities} initialStep={initialStep} initialHostName={user?.name} />
  );
}
