import { TrackingRepository } from '../db/repositories/TrackingRepository.js';

export const TrackingService = {
  listByParcel: async (parcelId) => {
    const all = await TrackingRepository.findAll();
    return all.filter((t) => t.parcelId === parcelId);
  },
  create: (t) => TrackingRepository.create(t)
};

