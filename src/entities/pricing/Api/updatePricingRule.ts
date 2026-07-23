import api from "@/shared/services/Api";

import { ApiResponse, CreatePricingRulePayload, PricingRuleDto } from "./createPricingRule";

export interface UpdatePricingRulePayload extends Partial<CreatePricingRulePayload> {
  isActive?: boolean; 
}

export async function updatePricingRule(
  ruleId: string,
  updateData: UpdatePricingRulePayload
): Promise<PricingRuleDto> {
  // معمولاً برای آپدیت مقطعی از متد PATCH استفاده می‌شه
  const response = await api.patch<ApiResponse<PricingRuleDto>>(
    `/pricing-rules/${ruleId}`,
    updateData
  );

  return response.data.data;
}
