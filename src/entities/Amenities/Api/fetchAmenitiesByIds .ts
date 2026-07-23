import { API_URL } from "@/shared/config/env";

// تابع دوم: برای گرفتن امکانات خاص بر اساس آرایه‌ای از ID ها (متد POST)
export const fetchAmenitiesByIds = async (ids: number[]) => {
  if (!ids || ids.length === 0) return [];

  const res = await fetch(`${API_URL}/amenity/list-of-amenity`, { 
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    // پاس دادن ID ها به شکل بادی استاندارد بر اساس FindAmenityByIdsDto
    body: JSON.stringify({ ids }),
    // معمولاً درخواست‌های POST که برای سرچ داینامیک هستن رو کش نمی‌کنیم
    cache: 'no-store' 
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch amenities by IDs');
  }

  const responseData = await res.json();
  const data = responseData.data || responseData;

  if (!Array.isArray(data)) {
    throw new Error('Invalid data structure received from API');
  }

  return data;
};