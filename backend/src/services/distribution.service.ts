import { DistributionRepository } from '../db/repositories/DistributionRepository';
import type { Distribution } from '../schemas/distribution.schema';

export const DistributionService = {
  list: () => DistributionRepository.findAll(),
  get: (id: string) => DistributionRepository.findById(id),
  create: (d: Distribution) => DistributionRepository.create(d)
};

