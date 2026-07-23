import axios from 'axios';

// تایپ‌های دقیق خودتان را از فایل مربوطه ایمپورت کنید
import { RegisterPayload, RegisterResponse } from '@/entities/user/modal/type'; 

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * درخواست ثبت نام میزبان (مالک هتل)
 */
export const registerHostApi = async (payload: RegisterPayload): Promise<RegisterResponse> => {
  try {
    // استفاده از RegisterResponse به عنوان خروجی مورد انتظار axios
    const response = await axios.post<RegisterResponse>(
      `${API_BASE_URL}/auth/register-host`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || 'Registration failed!';
      throw new Error(errorMessage);
    }
    throw new Error('Unknown error occurred during registration.');
  }
};
