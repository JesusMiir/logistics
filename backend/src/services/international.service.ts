import { InternationalRepository } from '../db/repositories/InternationalRepository';
import type { International } from '../schemas/international.schema';

export const InternationalService = {
  list: () => InternationalRepository.findAll(),
  get: (id: string) => InternationalRepository.findById(id),
  create: (i: International) => InternationalRepository.create(i)
};

