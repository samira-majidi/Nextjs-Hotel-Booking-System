import api from "@/shared/services/Api";

export async function deletePricingRule(
  ruleId: string
): Promise<boolean> {
  // تو متد دلیت معمولاً دیتای خاصی برنمی‌گرده، پس همون وضعیت ریکوئست برامون کافیه
  const response = await api.delete(
    `/pricing-rules/${ruleId}`
  );

  // اگر استاتوس 200 یا 204 بود یعنی عملیات با موفقیت انجام شده
  return response.status === 200 || response.status === 204;
}
