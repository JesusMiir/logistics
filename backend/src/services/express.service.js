import { ExpressRepository } from '../db/repositories/ExpressRepository.js';

export const ExpressService = {
  list: () => ExpressRepository.findAll(),
  get: (id) => ExpressRepository.findById(id),
  create: (e) => ExpressRepository.create(e)
};

