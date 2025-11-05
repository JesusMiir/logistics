import { TrackingRepository } from '../db/repositories/TrackingRepository';
import type { Tracking } from '../schemas/tracking.schema';

export const TrackingService = {
  listByParcel: async (parcelId: string) => {
    const all = await TrackingRepository.findAll();
    return all.filter((t) => t.parcelId === parcelId);
  },
  create: (t: Tracking) => TrackingRepository.create(t)
};

