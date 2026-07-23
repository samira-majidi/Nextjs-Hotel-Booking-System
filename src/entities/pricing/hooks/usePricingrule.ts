import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createPricingRule,CreatePricingRulePayload } from '../Api/createPricingRule';
import { deletePricingRule } from '../Api/deletePricingRule';
import { getPricingRules } from '../Api/getAllRulePrice';
import { updatePricingRule,UpdatePricingRulePayload } from '../Api/updatePricingRule';


export const useCreatePricingRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // اینجا رو تغییر دادم تا هم roomId و هم data رو بگیره
    mutationFn: ({ roomId, data }: { roomId: string; data: CreatePricingRulePayload }) => 
      createPricingRule(roomId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pricingRules'] });
    },
  });
};

// --- 2. هوک آپدیت قانون قیمتی ---
export const useUpdatePricingRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePricingRulePayload }) => 
      updatePricingRule(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pricingRules'] });
    },
  });
};

// --- 3. هوک حذف قانون قیمتی ---
export const useDeletePricingRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deletePricingRule(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pricingRules'] });
    },
  });
};
export const useGetPricingRules = (roomId: string | number | null) => {
  return useQuery({
    // نام کلید با Invalidate ها یکی شد
    queryKey: ['pricingRules', roomId], 
    queryFn: () => getPricingRules(String(roomId)),
    enabled: !!roomId, 
  });
};
 
