import api from '@/shared/services/Api';

import { Hotel } from '../../../entities/hotel/model/types';

export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    path: string;
    version: string;
  };
}

export interface CreateHotelPayload {
  name: string;
  cityId: number;
  address: string;
  stars?: number;
  phone?: string;
  description: string;
  amenityIds?: number[];
  imageIds: number[];
}

export async function createHotel(payload: CreateHotelPayload): Promise<Hotel> {
  const response = await api.post<ApiResponse<Hotel>>('/hotels', payload);

  return response.data.data;
}
