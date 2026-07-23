import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateHotel, UpdateHotelPayload } from '../Api/updateHotel';

interface UpdateHotelVariables {
  hotelId: string | number;
  hotelData: UpdateHotelPayload;
}

export const useUpdateHotel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // استفاده از ساختار آبجکتی برای پاس دادن دو پارامتر
    mutationFn: ({ hotelId, hotelData }: UpdateHotelVariables) => 
      updateHotel(hotelId, hotelData),
    
    onSuccess: (updatedHotel) => {
      // ۱. باطل کردن کش هتل‌ها
      queryClient.invalidateQueries({ queryKey: ['my-hotel'] });
      // ۲. اگر لیست کلی هتل‌ها را داری (اختیاری)
      queryClient.invalidateQueries({ queryKey: ['hotels'] });
    },
  });
};
