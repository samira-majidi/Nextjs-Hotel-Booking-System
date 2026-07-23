import api from "@/shared/services/Api";

import { PricingRuleDto } from "./createPricingRule";

export interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode?: number;
}

// ۲. استفاده از اون در تابع
export async function getPricingRules(roomId: string): Promise<PricingRuleDto[]> {
  const response = await api.get<ApiResponse<PricingRuleDto[]>>(
    `/pricing-rules/${roomId}`
  );
  return response.data.data; 
}