"use client";

import { X } from "lucide-react";

import { City, Hotel } from "@/entities/hotel/model/types"; 

import { HotelCreateForm } from "./CreateHotelForm"; // اسم فایل رو بر اساس پروژه خودت چک کن

interface EditHotelModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel;
  cities: City[]; // 👈 اضافه شدن پراپ شهرها
}

export function EditHotelModal({ isOpen, onClose, hotel, cities }: EditHotelModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-gray-50 rounded-2xl w-full max-w-4xl max-h-[95vh] overflow-y-auto relative shadow-2xl">
        
        {/* دکمه بستن */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 sm:p-8 pt-10">
          {/* فرم به صورت مستقیم رندر میشه و نیازی به لودینگ اضافه نداره */}
          <HotelCreateForm initialData={hotel} cities={cities} />
        </div>
      </div>
    </div>
  );
}
