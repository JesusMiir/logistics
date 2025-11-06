import { InternationalRepository } from '../db/repositories/InternationalRepository.js';

export const InternationalService = {
  list: () => InternationalRepository.findAll(),
  get: (id) => InternationalRepository.findById(id),
  create: (i) => InternationalRepository.create(i)
};

