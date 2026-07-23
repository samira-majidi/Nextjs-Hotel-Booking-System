import { useMutation } from '@tanstack/react-query';

import { Hotel } from '@/entities/hotel/model/types';

import { createHotel, CreateHotelPayload } from '../../../features/create-hotel/Api/createHotel';
// یا اگر api/index.ts هست:
export const useCreateHotel = () => {
  return useMutation<Hotel, Error, CreateHotelPayload>({
    // اینجا تابع API شما مستقیماً به React Query وصل میشه
    mutationFn: (payload) => createHotel(payload),
  });
};
