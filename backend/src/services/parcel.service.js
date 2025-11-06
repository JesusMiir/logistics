import { ParcelRepository } from '../db/repositories/ParcelRepository.js';

export const ParcelService = {
  list: () => ParcelRepository.findAll(),
  get: (id) => ParcelRepository.findById(id),
  create: (p) => ParcelRepository.create(p)
};

