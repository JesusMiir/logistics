import { z } from 'zod';

export const parcelSchema = z.object({
  id: z.string().uuid(),
  trackingCode: z.string().min(1),
  senderName: z.string().min(1),
  receiverName: z.string().min(1),
  originAddress: z.string().min(1),
  destinationAddress: z.string().min(1),
  weight: z.number().positive(),
  price: z.number().nonnegative(),
  status: z.enum(['pending', 'in_transit', 'delivered', 'cancelled']),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});

export type Parcel = z.infer<typeof parcelSchema>;

