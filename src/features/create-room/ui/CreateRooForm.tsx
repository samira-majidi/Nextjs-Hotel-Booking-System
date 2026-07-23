import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation'
import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { GalleryImage } from '@/entities/hotel/model/types';
import { RoomDto } from '@/entities/room/model/types';
import { AutoUploadInput } from '@/shared/ui/AutoUploadInput';

// 👈 ایمپورت هوک‌های React Query (مسیرها رو در صورت نیاز تنظیم کن)
import { useCreateRoom } from '../hooks/useCreateRoom';
import { useUpdateRoom } from '../hooks/useUpdateForm';
import { CreateRoomFormValues, createRoomSchema, RoomType } from '../model/room.schema';

interface AddRoomFormProps {
  hotelId: number;
  initialData?: RoomDto | null;
  onSuccess?: () => void;
}

export const AddRoomForm: React.FC<AddRoomFormProps> = ({ hotelId, initialData, onSuccess }) => {
  const isEditing = !!initialData;

  // 👈 هوک‌های React Query رو فراخوانی می‌کنیم
  const { mutate: createRoomMutate, isPending: isCreating } = useCreateRoom(); 
  const { mutate: updateRoomMutate, isPending: isUpdating } = useUpdateRoom();

  // 👈 وضعیت لودینگ کلی فرم
  const isPending = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }, 
  } = useForm<CreateRoomFormValues>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: initialData ? {
      roomNumber: initialData.roomNumber,
      type: initialData.type as RoomType, 
      basePrice: Number(initialData.basePrice), 
      capacity: initialData.capacity,
      floor: initialData.floor || undefined,
      imageIds: initialData.galleryImages?.map((img: GalleryImage) => img.id) || [], 
    } : {
      roomNumber: '',
      type: RoomType.SINGLE,
      basePrice: 0,
      capacity: 1,
      floor: undefined,
      imageIds: [],
    },
  });
 const router = useRouter(); // 👈
  const currentImageIds = watch('imageIds') || [];

  // 👈 تابع onSubmit جدید با استفاده از React Query Mutate و Toast های استایل‌دهی شده
  const onSubmit = (data: CreateRoomFormValues) => {
    // تنظیمات استایل مشترک برای پیام‌ها (شیک، کوچک و مدت‌دار)
    const toastOptions = {
      duration: 3000, // پیام بعد از ۳ ثانیه محو میشه
      style: {
        fontSize: '12px',
        padding: '8px 16px',
        borderRadius: '100px', // گوشه‌های کاملا گرد
        fontWeight: 500,
      },
    };
   
  

    if (isEditing && initialData) {
      // 🟢 حالت ویرایش (Update)
      updateRoomMutate(
        { roomId: initialData.id, roomData: data }, 
        {
          onSuccess: () => {
            toast.success('Room updated successfully 🎉', {
              ...toastOptions,
              style: { ...toastOptions.style, background: '#10b981', color: '#fff' }, // سبز شیک
              iconTheme: { primary: '#fff', secondary: '#10b981' },
            });
            if (onSuccess) onSuccess(); 
          },
          onError: (error) => {
            toast.error('Failed to update room!', {
              ...toastOptions,
              style: { ...toastOptions.style, background: '#ef4444', color: '#fff' }, // قرمز شیک
              iconTheme: { primary: '#fff', secondary: '#ef4444' },
            });
            console.error(error);
          },
        }
      );
    } else {
      // 🔵 حالت ساخت (Create)
createRoomMutate(
  { hotelId, roomData: data }, 
  {
    onSuccess: () => {
      toast.success('Room created successfully 🎉', {
        ...toastOptions,
        style: { ...toastOptions.style, background: '#10b981', color: '#fff' },
        iconTheme: { primary: '#fff', secondary: '#10b981' },
      }); // 👈 پرانتز توست اینجا بسته میشه
      
      router.refresh(); // 👈 رفرش رو بیار اینجا (بیرون از توست)
      
      if (onSuccess) onSuccess(); 
    },
          onError: (error) => {
            toast.error('Failed to create room!', {
              ...toastOptions,
              style: { ...toastOptions.style, background: '#ef4444', color: '#fff' },
              iconTheme: { primary: '#fff', secondary: '#ef4444' },
            });
            console.error(error);
          },
        }
      );
    }
  };

  // استایل‌های مشترک
  const getInputClasses = (hasError: boolean) =>
    `w-full pl-9 lg:pl-[40px] pr-3 py-1.5 lg:py-2 border rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none transition-colors bg-white/80 lg:bg-white text-[12px] lg:text-[13px] ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500'
        : 'border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
    }`;

  const iconClasses = "h-4 w-4 lg:h-[18px] lg:w-[18px] text-gray-400";
  const errorTextClasses = "text-red-500 text-[10px] lg:text-[11px] mt-0.5 ml-1";

  return (
    <div className="flex flex-col w-full lg:h-auto overflow-hidden bg-transparent lg:bg-white lg:px-6 lg:py-4 rounded-none lg:rounded-2xl shadow-none lg:shadow-[0_4px_20px_rgb(0,0,0,0.04)] border-none lg:border lg:border-gray-100">
      
      {/* هدر فرم */}
      <div className="shrink-0 text-center mb-5 lg:mb-6 mt-1 lg:mt-0 px-4">
        <h2 className="text-lg lg:text-xl font-semibold text-gray-800 mb-0.5 lg:mb-1">
          {isEditing ? 'Edit Room' : 'Add New Room'}
        </h2>
        <p className="text-gray-500 text-[11px] lg:text-[13px]">Enter the room details for this property</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col overflow-hidden">
        
        {/* بخش اسکرول‌دار: فیلدها */}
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
                    setValue('imageIds', [...currentImageIds, Number(imageId)], { shouldValidate: true, shouldDirty: true });
                  }}
                />
              </div>
            </div>
            {errors.imageIds && <p className={errorTextClasses}>{errors.imageIds.message}</p>}
          </div>

          {/* Room Number */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                </svg>
              </div>
              <input {...register('roomNumber')} placeholder="Room Number (e.g. 101)" className={getInputClasses(!!errors.roomNumber)} />
            </div>
            {errors.roomNumber && <p className={errorTextClasses}>{errors.roomNumber.message}</p>}
          </div>

          {/* Room Type */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </div>
              <select {...register('type')} className={`${getInputClasses(!!errors.type)} appearance-none`}>
                {Object.values(RoomType).map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            {errors.type && <p className={errorTextClasses}>{errors.type.message}</p>}
          </div>

          {/* Grid for Price & Capacity */}
          <div className="grid grid-cols-2 gap-2 lg:gap-3 shrink-0">
            {/* Base Price */}
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <input type="number" step="0.01" {...register('basePrice', { valueAsNumber: true })} placeholder="Base Price ($)" className={getInputClasses(!!errors.basePrice)} />
              </div>
              {errors.basePrice && <p className={errorTextClasses}>{errors.basePrice.message}</p>}
            </div>

            {/* Capacity */}
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <input type="number" {...register('capacity', { valueAsNumber: true })} placeholder="Capacity" className={getInputClasses(!!errors.capacity)} />
              </div>
              {errors.capacity && <p className={errorTextClasses}>{errors.capacity.message}</p>}
            </div>
          </div>

          {/* Floor */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className={iconClasses} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <input type="number" {...register('floor', { valueAsNumber: true })} placeholder="Floor (Optional)" className={getInputClasses(!!errors.floor)} />
            </div>
            {errors.floor && <p className={errorTextClasses}>{errors.floor.message}</p>}
          </div>

        </div>

        {/* فوتر چسبان */}
        <div className="shrink-0 bg-transparent lg:bg-white pt-2 border-t border-transparent lg:border-gray-100 pb-2 lg:pb-0 mt-2">
          <button
            type="submit"
            disabled={isPending}
             className="w-fit px-10 bg-[#0A58CA] text-white font-medium py-2 lg:py-2.5 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 shadow-sm text-[13px] lg:text-[14px] flex items-center justify-center gap-2 lg:w-full"
          >
            {isPending ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              isEditing ? 'Save Changes' : 'Add Room'
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
