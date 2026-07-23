import { Hotel } from "@/entities/hotel/model/types";
import api from "@/shared/services/Api";

export type UpdateHotelPayload = {
  name?: string;
  description?: string;
  location?: string;
    amenityIds?: number[];
  // سایر فیلدهایی که در UpdateHotelDto سمت بک‌اند داری
};

export async function updateHotel(hotelId: string | number, hotelData: UpdateHotelPayload): Promise<Hotel> {
  const response = await api.patch<{ data: Hotel }>(`/hotels/${hotelId}`, hotelData);
  return response.data.data;
}
