// types/reservation.ts

// بهتره تایپ Room رو جداگانه تعریف کنیم تا ساختار تمیزتر بمونه
export interface Room {
  id: string;
  roomNumber: string;
  type: string;
  basePrice: string;
  capacity: number;
}

// تایپ User (مهمان ثبت‌نام شده)
export interface User {
  id: number;
  name: string;
  lastName: string;
  email: string;
}

export interface Reservation {
  id: string;
  guestName: string;
  guestPhone: string;
  numberOfGuests: number;
  
  // اطلاعات اتاق
  room: Room;
  roomId: string;
  
  // تاریخ‌ها
  checkInDate: string;
  checkOutDate: string;
  
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
  
  // دقت کن که totalPrice از سمت دیتابیس (احتمالاً به خاطر نوع Decimal) به صورت رشته میاد
  totalPrice: string; 
  
  specialRequests?: string | null;
  
  // اطلاعات زمانی
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
  cancelledAt?: string | null;
  paidAt?: string | null;
  paymentId?: string | null;
  
  // اطلاعات کاربر سیستم
  user: User;
  userId: number;
}

export interface ReservationListProps {
  reservations: Reservation[];
}
