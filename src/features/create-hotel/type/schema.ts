import { z } from 'zod';

export const createHotelSchema = z.object({
  name: z.string()
    .min(3, 'Hotel name must be at least 3 characters')
    .max(128, 'Hotel name cannot be longer than 128 characters'),
  
  // Since inputs usually return strings, we use coerce to convert to number
  cityId: z.coerce.number().min(1, 'City selection is required'), 
  
  address: z.string()
    .min(5, 'Address must be at least 5 characters')
    .max(255, 'Address cannot be longer than 255 characters'),
  
  stars: z.coerce.number()
    .min(1, 'Minimum is 1 star')
    .max(5, 'Maximum is 5 stars')
    .optional(),
  
  phone: z.string()
    .max(20, 'Phone number is too long')
    .optional(),
  
  description: z.string()
    .min(1, 'Description is required')
    .max(2000, 'Description is too long'),
  
  amenityIds: z.array(z.number()).optional(),
  
  imageIds: z.array(z.coerce.number()), 
});

// Extracting the type from schema for form usage
export type CreateHotelFormValues = z.infer<typeof createHotelSchema>;
