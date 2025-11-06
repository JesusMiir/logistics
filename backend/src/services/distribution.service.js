import { DistributionRepository } from '../db/repositories/DistributionRepository.js';

export const DistributionService = {
  list: () => DistributionRepository.findAll(),
  get: (id) => DistributionRepository.findById(id),
  create: (d) => DistributionRepository.create(d)
};

