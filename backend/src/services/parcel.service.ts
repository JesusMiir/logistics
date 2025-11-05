import { ParcelRepository } from '../db/repositories/ParcelRepository';
import type { Parcel } from '../schemas/parcel.schema';

export const ParcelService = {
  list: () => ParcelRepository.findAll(),
  get: (id: string) => ParcelRepository.findById(id),
  create: (p: Parcel) => ParcelRepository.create(p)
};

