'use client';

import { BedDouble, Eye,Pencil, Trash2 } from 'lucide-react';

import { RoomDto } from '@/entities/room/model/types';

interface HotelRoomsListProps {
  rooms: RoomDto[];
  onEdit?: (room: RoomDto) => void; 
  onPreview: (room: RoomDto) => void; 
  onDelete?: (room: RoomDto) => void; // اضافه کردن پروپ حذف
}

export function HotelRoomsListsDashboard({ rooms, onEdit, onPreview, onDelete }: HotelRoomsListProps) {
  // اگر لیست خالی بود
  if (!rooms || rooms.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500 border rounded-xl bg-gray-50 mt-4">
        there is no room , add new room
      </div>
    );
  }

  return (
    <div className="w-full mt-4">
      {/* هدر جدول - فقط در دسکتاپ نمایش داده می‌شود */}
      <div className="hidden md:grid grid-cols-[3fr_1fr_1fr_auto] gap-4 py-3 text-sm font-bold text-gray-500 border-b border-gray-200">
        <div>Room Type</div>
        <div>Status</div>
        <div>Price</div>
        <div className="w-8 text-right">Actions</div>
      </div>

      {/* لیست اتاق‌ها */}
      <div className="divide-y divide-gray-100">
        {rooms.map((room) => {
          // بررسی وضعیت برای استایل‌دهی (برای هر دو حالت AVAILABLE یا Active)
          const isActive = room.status === 'Active' || room.status === 'AVAILABLE';

          return (
            <div key={room.id} className="hover:bg-gray-50/50 transition-colors duration-200">
              
              {/* ======================= */}
              {/*       نمای دسکتاپ       */}
              {/* ======================= */}
              <div className="hidden md:grid grid-cols-[3fr_1fr_1fr_auto] gap-4 py-4 items-center">
                
                {/* 1. اطلاعات اتاق */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-50  flex items-center justify-center text-blue-400  shrink-0">
                    <BedDouble className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{room.roomNumber}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      Max {room.capacity} guests • {room.floor} floor
                    </p>
                  </div>
                </div>

                {/* 2. وضعیت (Status) */}
                <div>
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-bold border uppercase tracking-wider ${
                    isActive 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-emerald-500' : 'bg-gray-500'
                    }`}></span>
                    {room.status}
                  </span>
                </div>


                {/* 3. قیمت (Price) */}
                <div className="text-sm">
                  <span className="font-bold text-gray-900">${room.basePrice}</span>
                  <span className="text-gray-500"> / night</span>
                </div>

                {/* 4. دکمه‌های اکشن (دسکتاپ) */}
                <div className="flex items-center gap-2 justify-end">
                  <button 
                    onClick={() => onPreview(room)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Preview"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => onEdit?.(room)}
                    className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => onDelete?.(room)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* ======================= */}
              {/*        نمای موبایل      */}
              {/* ======================= */}
              <div className="flex flex-col gap-3 py-4 md:hidden">
                <div className="flex justify-between items-start">
                  
                  {/* اطلاعات اتاق و آیکون */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-blue-500 shrink-0">
                      <BedDouble className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{room.roomNumber}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Max {room.capacity} guests • {room.floor} floor
                      </p>
                    </div>
                  </div>

                  {/* دکمه‌های اکشن (موبایل) */}
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onPreview(room)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-blue-100"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onEdit?.(room)}
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-emerald-100"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete?.(room)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* بخش وضعیت و قیمت در موبایل */}
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-dashed border-gray-100">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border uppercase ${
                    isActive 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-emerald-500' : 'bg-gray-500'
                    }`}></span>
                    {room.status}
                  </span>

                  <div className="text-sm">
                    <span className="font-bold text-gray-900">${room.basePrice}</span>
                    <span className="text-gray-500 text-xs"> / night</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
