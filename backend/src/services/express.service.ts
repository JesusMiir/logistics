import { ExpressRepository } from '../db/repositories/ExpressRepository';
import type { ExpressDelivery } from '../schemas/express.schema';

export const ExpressService = {
  list: () => ExpressRepository.findAll(),
  get: (id: string) => ExpressRepository.findById(id),
  create: (e: ExpressDelivery) => ExpressRepository.create(e)
};

