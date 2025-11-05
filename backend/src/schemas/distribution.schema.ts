import { z } from 'zod';

export const distributionSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  description: z.string().min(1),
  baseCost: z.number().nonnegative(),
  estimatedDays: z.number().int().nonnegative()
});

export type Distribution = z.infer<typeof distributionSchema>;

