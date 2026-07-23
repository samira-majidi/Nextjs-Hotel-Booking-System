import { z } from 'zod';

export enum RoomType {
  SINGLE = 'SINGLE',
  DOUBLE = 'DOUBLE',
  TWIN = 'TWIN',
  SUITE = 'SUITE',
  DELUXE = 'DELUXE',
}

export const createRoomSchema = z.object({
  roomNumber: z
    .string()
    .min(1, { message: 'Room number is required' })
    .max(10, { message: 'Room number must be at most 10 characters' }),

  type: z.nativeEnum(RoomType, { message: 'Invalid room type' }),

  basePrice: z
    .number({ message: 'Base price must be a valid number' })
    .min(0, { message: 'Base price cannot be negative' }),

  capacity: z
    .number({ message: 'Capacity must be a valid number' })
    .int({ message: 'Capacity must be an integer' })
    .min(1, { message: 'Capacity must be at least 1' }),

  floor: z
    .number({ message: 'Floor must be a valid number' })
    .int({ message: 'Floor must be an integer' })
    .optional(),          // 👈 نه coerce، نه or(z.literal(''))

  imageIds: z.array(z.number()).optional(),
});

export type CreateRoomFormValues = z.infer<typeof createRoomSchema>;
