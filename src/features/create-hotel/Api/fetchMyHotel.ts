import { SingleHotelResponse } from '@/entities/hotel/model/types/singleHotelRespose';
import { API_URL } from '@/shared/config/env';

export async function fetchMyHotel(
  userId: string, 
  token: string
): Promise<SingleHotelResponse | false> {
  
  const targetUrl = `${API_URL}/hotels/my-hotel?userId=${userId}`;
  
  if (!token) return false; 

  try {
    const res = await fetch(targetUrl, {
      cache: 'no-store', 
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) return false; 

    const data = await res.json();
    
    // 1️⃣ چک کردن حالت‌های عمومی (خالی، آرایه خالی، آبجکت کاملا خالی)
    if (!data) return false;
    if (Array.isArray(data) && data.length === 0) return false;
    if (typeof data === 'object' && Object.keys(data).length === 0) return false;
    
    // 2️⃣ چک کردن ساختار دقیق بک‌اند شما { data: null }
    if (data.data === null || (Array.isArray(data.data) && data.data.length === 0)) {
       return false;
    }

    return data as SingleHotelResponse;

  } catch (error) {
    return false;
  }
}
