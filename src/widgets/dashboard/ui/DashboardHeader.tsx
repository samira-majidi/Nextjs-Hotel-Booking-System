"use client";

import { BadgeCheck, Edit, Eye, MapPin } from "lucide-react";
import { useState } from "react"; // 👈 ۱. اضافه شدن useState

import { Amenities, City } from "@/entities/hotel/model/types";
import { Hotel } from "@/entities/hotel/model/types/hotelcard";
import { HotelGallery } from "@/entities/hotel/ui/HotelGallery";
import { HotelInfo } from "@/entities/hotel/ui/HotelInfo";
// 👈 ۲. فراموش نکن مسیر دقیق فایل مودال رو بر اساس ساختار پروژه‌ت آپدیت کنی
import { EditHotelModal } from "@/features/create-hotel/ui/EditHotelModal";
import Logo from "@/shared/ui/Logo";

interface HotelProfileHeaderProps {
  hotel: Hotel;
  cities: City[];
  amenities :Amenities[];
}

export default function HotelProfileHeader({ hotel, cities ,amenities, }: HotelProfileHeaderProps) {
  // 👈 ۳. تعریف استیت برای مدیریت باز و بسته بودن مودال ویرایش
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white shadow-sm overflow-hidden">
        {/* Header Bar: Logo + Fake View Stat */}
        <div className="w-full h-18 sm:h-19 bg-white flex items-center justify-between px-2 sm:px lg:px-29">
          <Logo />
        </div>

        {/* Gallery Section */}
        <HotelGallery images={hotel?.galleryImages || []} />

        {/* Info & Actions Section */}
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-7 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-9">
          
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-5">
              <HotelInfo
                name={hotel?.name || "Unnamed Hotel"} 
                stars={hotel?.stars || 0}
                  amenities={hotel?.amenities || []}
              />
            </div>
            
          

            {/* Address */}
            <div className="flex items-center text-gray-400 text-sm">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>
                {hotel?.city?.name ? `${hotel.city.name}, ` : ""}
                {hotel?.address || "No address provided"}
              </span>
            </div>
          </div>
          
            {/* 👆 پایان بخش امکانات 👆 */}
          {/* Right Side: Actions */}
          <div className="flex sm:items-center gap-4 w-full sm:w-auto shrink-0">
            {/* 👈 ۴. اضافه کردن onClick به دکمه برای باز کردن مودال */}
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 bg-emerald-600 border border-transparent rounded-lg text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* 👈 ۵. قرار دادن مودال در اینجا و پاس دادن پراپ‌های لازم */}
      <EditHotelModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        hotel={hotel as Hotel} // (اگه تایپ‌ها کمی متفاوت بود می‌تونی هندلش کنی)
        cities={cities} 
      />
    </>
  );
}
