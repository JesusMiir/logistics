import { z } from 'zod';

export const trackingSchema = z.object({
  id: z.string().uuid(),
  parcelId: z.string().uuid(),
  location: z.string().min(1),
  status: z.enum(['picked_up', 'in_transit', 'arrived_hub', 'out_for_delivery', 'delivered']),
  timestamp: z.coerce.date()
});

export type Tracking = z.infer<typeof trackingSchema>;

