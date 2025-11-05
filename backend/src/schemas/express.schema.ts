import { z } from 'zod';

export const expressDeliverySchema = z.object({
  id: z.string().uuid(),
  parcelId: z.string().uuid(),
  priorityLevel: z.enum(['same_day', 'next_day']),
  extraFee: z.number().nonnegative(),
  courierName: z.string().min(1),
  estimatedArrival: z.coerce.date()
});

export type ExpressDelivery = z.infer<typeof expressDeliverySchema>;

