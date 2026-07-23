import api from '@/shared/services/Api';

// اگر ApiResponse رو قبلاً تو یک فایل shared تعریف کردی، از همونجا ایمپورتش کن
// import { ApiResponse } from '@/shared/types/api'; 
export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    path: string;
    version: string;
  };
}

// این تایپ بر اساس JSON Body که فرستادی ساخته شده
export interface CreatePricingRulePayload {
  startDate: string; // فرمت: YYYY-MM-DD
  endDate: string;   // فرمت: YYYY-MM-DD
  price: number;
  type: string;      // مثلاً: 'WEEKEND', 'SEASONAL'
  priority: number;
  description?: string;
}

export interface PricingRuleDto {
  id: string;
  roomId: string;
  startDate: string;
  endDate: string;
  price: string | number; 
  type: string;
  priority: number;
  description: string;
  // فیلدهای زمانی که معمولاً تایپ‌اوآرام اضافه می‌کنه
  createdAt?: string; 
  updatedAt?: string;
}
export async function createPricingRule(
  roomId: string, 
  pricingData: CreatePricingRulePayload
): Promise<PricingRuleDto> {
  
 
  const response = await api.post<ApiResponse<PricingRuleDto>>(
    `/pricing-rules/${roomId}`, 
    pricingData
  );
 console.log(response.data.data);
  return response.data.data;
}
