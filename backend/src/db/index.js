import { InMemoryRepository } from './orm.js';

export const db = {
  distributions: new InMemoryRepository(),
  parcels: new InMemoryRepository(),
  express: new InMemoryRepository(),
  international: new InMemoryRepository(),
  tracking: new InMemoryRepository()
};

