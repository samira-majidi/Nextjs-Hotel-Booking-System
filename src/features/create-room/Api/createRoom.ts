import { RoomDto } from '@/entities/room/model/types';
import api from '@/shared/services/Api';

// اگر ApiResponse رو قبلا توی یک فایل shared تعریف کردی، می‌تونی از اونجا ایمپورت کنی
export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    path: string;
    version: string;
  };
}

export interface CreateRoomPayload {
  roomNumber: string;
  type: string; 
  basePrice: number;
  capacity: number;
  floor?: number;
  imageIds?: number[];
}

export async function createRoom(hotelId: string | number, roomData: CreateRoomPayload): Promise<RoomDto> {
  // اینجا دیگه api خودش زحمت ارسال توکن و هدرها رو می‌کشه
  const response = await api.post<ApiResponse<RoomDto>>(`/rooms/hotel/${hotelId}`, roomData);
 console.log(response.data.data);
  // دقیقاً مثل متد هتل، دیتای اصلی رو برمی‌گردونیم
  return response.data.data;
}
