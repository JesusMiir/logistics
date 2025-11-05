import { z } from 'zod';

export const internationalSchema = z.object({
  id: z.string().uuid(),
  parcelId: z.string().uuid(),
  countryFrom: z.string().min(1),
  countryTo: z.string().min(1),
  customsFee: z.number().nonnegative(),
  declarationNumber: z.string().min(1),
  estimatedArrival: z.coerce.date()
});

export type International = z.infer<typeof internationalSchema>;

