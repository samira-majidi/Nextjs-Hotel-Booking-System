'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { AmenitiesSelector, AmenityItem } from '@/entities/Amenities/ui/CategorizedAmenitiesUI';
import { HotelAmenities } from '@/entities/hotel/ui/HotelAmenity';

import { updateHotel } from '../create-hotel/Api/updateHotel';

interface ManageAmenitiesSectionProps {
  hotelId: number;
  amenities: AmenityItem[]; 
  initialSelectedIds?: number[]; 
}

export default function ManageAmenitiesSection({ 
  hotelId, 
  amenities, 
  initialSelectedIds = [] 
}: ManageAmenitiesSectionProps) {
  const router = useRouter(); 
  
  // State for the temporary notification message
  const [notification, setNotification] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  
  const { control, handleSubmit, watch, formState: { isSubmitting } } = useForm({
    defaultValues: {
      amenitiesIds: initialSelectedIds,
    },
  });

  const currentSelectedIds = watch('amenitiesIds');

  // Filter full amenity objects based on selected IDs
  const selectedAmenitiesObjects = amenities.filter(amenity => 
    currentSelectedIds.includes(amenity.id)
  );

  // Helper function to show a message for 3 seconds
  const showNotification = (text: string, type: 'success' | 'error') => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const onSubmit = async (data: { amenitiesIds: number[] }) => {
    try {
      await updateHotel(hotelId, { 
        amenityIds: data.amenitiesIds
      });
      
      showNotification('Amenities updated successfully!', 'success');
      
      // Refresh the route to update server-side data
      router.refresh();
      
    } catch (error) {
      showNotification('Failed to update amenities.', 'error');
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      
    
      <div className="flex items-center justify-end gap-4">
        {/* Temporary Notification Message */}
        {notification && (
          <span className={`text-sm font-medium ${notification.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
            {notification.text}
          </span>
        )}
        
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save Amenities'}
        </button>
      </div>

      <Controller
        name="amenitiesIds"
        control={control}
        render={({ field }) => (
          <AmenitiesSelector
            amenities={amenities}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
        {/* Real-time preview of selected amenities */}
      <section id="amenities" className="scroll-mt-32">
        <HotelAmenities amenities={selectedAmenitiesObjects} />
      </section>
      
    </form>
  );
}
