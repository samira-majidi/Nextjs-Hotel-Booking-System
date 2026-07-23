import { useMutation, useQueryClient } from '@tanstack/react-query';

import { RoomDto } from '@/entities/room/model/types';

// مسیر ایمپورت تابع createRoom و تایپ‌ها رو بر اساس ساختار پروژه‌ات تنظیم کن
import { createRoom,CreateRoomPayload,  } from '../Api/createRoom';

// تعریف تایپ برای ورودی‌های میوتیشن
interface CreateRoomVariables {
  hotelId: string | number;
  roomData: CreateRoomPayload;
}

export const useCreateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation<RoomDto, Error, CreateRoomVariables>({
    mutationFn: ({ hotelId, roomData }) => createRoom(hotelId, roomData),
    onSuccess: (data, variables) => {
     
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
        
    },
    onError: (error) => {
      console.error('Error creating room:', error);
    }
  });
};
