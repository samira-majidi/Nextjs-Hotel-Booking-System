import { useMutation, useQueryClient } from '@tanstack/react-query';

import { CreateRoomPayload } from '../Api/createRoom';
import { updateRoom } from '../Api/updateRoom';

// یه اینترفیس یا تایپ برای ورودی‌های این میوتیشن می‌سازیم
interface UpdateRoomVariables {
  roomId: string | number;
  roomData: Partial<CreateRoomPayload>;
}

export const useUpdateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // تغییر کلیدی اینجاست: ورودی‌ها رو به شکل یک آبجکت می‌گیریم
    mutationFn: ({ roomId, roomData }: UpdateRoomVariables) => updateRoom(roomId, roomData),
    
    onSuccess: () => {
      // بعد از آپدیت موفق، کش لیست اتاق‌ها رو باطل می‌کنیم تا دیتای جدید فچ بشه
      queryClient.invalidateQueries({ queryKey: ['rooms'] }); 
    },
  });
}
