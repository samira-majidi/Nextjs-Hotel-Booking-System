import { RoomDto } from "@/entities/room/model/types";
import api from "@/shared/services/Api";

import { ApiResponse, CreateRoomPayload } from "./createRoom";

// می‌توانید این تایپ را زیر CreateRoomPayload اضافه کنید
export type UpdateRoomPayload = Partial<CreateRoomPayload>;

export async function updateRoom(roomId: string | number, roomData: UpdateRoomPayload): Promise<RoomDto> {
  // ارسال درخواست PATCH به اندپوینت آپدیت اتاق با استفاده از آیدی اتاق
  const response = await api.patch<ApiResponse<RoomDto>>(`/rooms/${roomId}`, roomData);

  // دقیقاً مثل متد ساخت، دیتای اصلی (RoomDto) رو از داخل response.data.data برمی‌گردونیم
  return response.data.data;
}
