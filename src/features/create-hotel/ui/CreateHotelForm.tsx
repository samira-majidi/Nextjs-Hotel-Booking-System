'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

import { useCreateHotel } from '@/entities/hotel/hooks/useCreateHotel';
import { Amenities, City, GalleryImage, Hotel } from '@/entities/hotel/model/types';
import { CitySelect } from '@/features/create-hotel/ui/CitySelect';
import { AutoUploadInput } from '@/shared/ui/AutoUploadInput';

import { useUpdateHotel } from '../hooks/useUpdateHotel';
import { createHotelSchema } from '../type/schema';

type FormInput = z.input<typeof createHotelSchema>;
type FormOutput = z.output<typeof createHotelSchema>;

interface HotelCreateFormProps {
  cities: City[];
  initialData?: Hotel;
}

export const HotelCreateForm = ({ cities, initialData }: HotelCreateFormProps) => {
  // 👇 اصلاح نام‌گذاری برای مدیریت همزمان وضعیت‌های لودینگ
  const { mutate: createHotel, isPending: isCreating } = useCreateHotel();
  const { mutate: updateHotelAction, isPending: isUpdating } = useUpdateHotel(); 
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  // وضعیت لودینگ نهایی که به دکمه پاس داده میشه
  const isPending = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<FormInput, undefined, FormOutput>({
    resolver: zodResolver(createHotelSchema),
    defaultValues: {
      name: initialData?.name || '',
      cityId: initialData?.cityId || undefined,
      address: initialData?.address || '',
      stars: initialData?.stars || 1,
      phone: initialData?.phone || '',
      description: initialData?.description || '',
      imageIds: initialData?.galleryImages?.map((img: GalleryImage) => img.id) || [],
      amenityIds: initialData?.amenities?.map((a: Amenities) => a.id) || [],
    },
  });
const router = useRouter();
  // 👇 تابع onSubmit جدید با پشتیبانی از هر دو حالت ساخت و ویرایش
  const onSubmit: SubmitHandler<FormOutput> = (data) => {
    if (initialData && initialData.id) {
      updateHotelAction(
        { hotelId: initialData.id, hotelData: data },
        {
          onSuccess: () => setShowSuccessModal(true),
          onError: () => alert('Error updating hotel.'),
        }
      );
    } else {
      createHotel(data, {
        onSuccess: () => setShowSuccessModal(true),
        onError: () => alert('Error creating hotel.'),
      });
    }
  };

  const currentImageIds = watch('imageIds') || [];

  const getInputClasses = (hasError: boolean) =>
    `w-full pl-9 lg:pl-[40px] pr-3 py-1.5 lg:py-2 border rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none transition-colors bg-white/80 lg:bg-white text-[12px] lg:text-[13px] ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
        : 'border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
    }`;

  const iconClasses = "h-4 w-4 lg:h-[18px] lg:w-[18px] text-gray-400";
  const errorTextClasses = "text-red-500 text-[10px] lg:text-[11px] mt-0.5 ml-1";
  console.log("Form Errors: ", errors);

  return (
    <>
      <div className="flex flex-col w-full lg:h-auto overflow-hidden bg-transparent lg:bg-white lg:px-6 lg:py-4 rounded-none lg:rounded-2xl shadow-none lg:shadow-[0_4px_20px_rgb(0,0,0,0.04)] border-none lg:border lg:border-gray-100">
        
        {/* هدر فرم */}
        <div className="shrink-0 text-center mb-5 lg:mb-6 mt-1 lg:mt-0 px-4">
          <h2 className="text-lg lg:text-xl font-semibold text-gray-800 mb-0.5 lg:mb-1">
            {initialData ? 'Edit Your Property' : 'List Your Property'}
          </h2>
          <p className="text-gray-500 text-[11px] lg:text-[13px]">
            {initialData ? 'Update your hotel details' : 'Fill in the details to start hosting guests'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col overflow-hidden">
          
          {/* بخش اسکرول‌دار: فیلدها اینجا قرار می‌گیرند */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 lg:space-y-3 pb-2">
            
            {/* Image Upload */}
            <div className="relative shrink-0">
              <div className={`border border-dashed rounded-lg px-2.5 py-1.5 flex flex-row items-center justify-between transition-colors bg-white/80 lg:bg-white ${errors.imageIds ? 'border-red-400 bg-red-50/30' : 'border-gray-300 hover:border-blue-400 bg-gray-50/50'}`}>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div className="flex flex-col">
                    <p className="text-[11px] lg:text-[12px] font-medium text-gray-700">Upload Images</p>
                    <div className="mt-0.5 flex items-center gap-1 text-[9px] lg:text-[10px] text-gray-500">
                      <span>Uploaded:</span>
                      <span className="bg-blue-100 text-blue-700 font-bold px-1.5 rounded-full">{currentImageIds.length}</span>
                    </div>
                  </div>
                </div>
                <div className="w-24 lg:w-36">
                  <AutoUploadInput
                    label=""
                    onUploadSuccess={(imageId) => {
                      setValue('imageIds', [...currentImageIds, Number(imageId)], { 
                        shouldValidate: true, 
                        shouldDirty: true 
                      });
                    }}
                  />
                </div>
              </div>
              {errors.imageIds && <p className={errorTextClasses}>{errors.imageIds.message}</p>}
            </div>

            {/* Hotel Name */}
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <input {...register('name')} placeholder="Hotel Name" className={getInputClasses(!!errors.name)} />
              </div>
              {errors.name && <p className={errorTextClasses}>{errors.name.message}</p>}
            </div>

            {/* City Select */}
            <div className="relative shrink-0">
              <CitySelect cities={cities} registration={register('cityId')} error={errors.cityId?.message} />
            </div>

            {/* Address */}
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <input {...register('address')} placeholder="Full Address" className={getInputClasses(!!errors.address)} />
              </div>
              {errors.address && <p className={errorTextClasses}>{errors.address.message}</p>}
            </div>

            {/* Grid for Stars & Phone */}
            <div className="grid grid-cols-2 gap-2 lg:gap-3 shrink-0">
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <input type="number" {...register('stars' ,{ valueAsNumber: true })} min={1} max={5} placeholder="Stars (1-5)" className={getInputClasses(!!errors.stars)} />
                </div>
                {errors.stars && <p className={errorTextClasses}>{errors.stars.message}</p>}
              </div>
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <input {...register('phone')} placeholder="Phone" className={getInputClasses(!!errors.phone)} />
                </div>
                {errors.phone && <p className={errorTextClasses}>{errors.phone.message}</p>}
              </div>
            </div>

            {/* Description */}
            <div className="shrink-0 flex flex-col min-h-[80px]">
              <div className="relative flex-1 flex">
                <textarea
                  {...register('description')}
                  placeholder="Describe the hotel amenities and rules..."
                  className={`resize-none flex-1 w-full p-2 ${getInputClasses(!!errors.description)}`}
                  style={{ paddingLeft: '1rem' }} 
                />
              </div>
              {errors.description && <p className={errorTextClasses}>{errors.description.message}</p>}
            </div>
            
          </div>

          {/* فوتر */}
          <div className="shrink-0 bg-transparent lg:bg-white pt-2 border-t border-transparent lg:border-gray-100 pb-2 lg:pb-0">
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-[#0A58CA] text-white font-medium py-2 lg:py-2.5 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 shadow-sm text-[13px] lg:text-[14px] flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                initialData ? 'Update Hotel' : 'Create Hotel'
              )}
            </button>

            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-emerald-500">
            </div>
          </div>

        </form>
      </div>

      {/* مودال موفقیت */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <div className="bg-white p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-sm w-full mx-4 transition-all transform scale-100 opacity-100">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-5 shadow-inner">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
              {initialData ? 'Hotel Updated Successfully!' : 'Hotel Created Successfully!'}
            </h3>
            <p className="text-gray-500 text-[13px] text-center mb-6">
              {initialData 
                ? 'Your property details have been successfully updated.' 
                : 'Your property has been successfully listed and is now ready for guests.'}
            </p>
            <button 
  onClick={() => {
    setShowSuccessModal(false); // اول مودال رو می‌بندیم که تو پس‌زمینه گیر نکنه
    router.push('/dashboard');  // بعد می‌ریم به داشبورد
  }}
  className="w-full bg-[#0A58CA] text-white text-center font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg text-sm"
>
  Go to Dashboard
</button>

          </div>
        </div>
      )}
    </>
  );
};
