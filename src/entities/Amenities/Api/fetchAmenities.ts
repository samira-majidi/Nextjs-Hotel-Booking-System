import { API_URL } from '@/shared/config/env';

// تابع اول: برای گرفتن لیست امکانات (با قابلیت فیلتر بر اساس type)
export const fetchAmenities = async (type?: string) => {
  // ساخت URL پویا بر اساس اینکه type پاس داده شده یا نه
  const url = new URL(`${API_URL}/amenity`);
  if (type) {
    url.searchParams.append('type', type);
  }

  const res = await fetch(url.toString(), { 
    // کش کردن دیتا برای ۲۴ ساعت، مشابه تابع شهرها
    next: { tags: ['amenities-collection'], revalidate: 86400 } 
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch amenities');
  }

  const responseData = await res.json();

  // اگر بک‌اند شما دیتا رو مستقیم به صورت آرایه میده از responseData استفاده کن
  // اگر داخل آبجکت data می‌ذاره از responseData.data استفاده کن
  const data = responseData.data || responseData;

  if (!Array.isArray(data)) {
    throw new Error('Invalid data structure received from API');
  }

  return data;
};



