import { InMemoryRepository } from './orm';
import type { Distribution } from '../schemas/distribution.schema';
import type { Parcel } from '../schemas/parcel.schema';
import type { ExpressDelivery } from '../schemas/express.schema';
import type { International } from '../schemas/international.schema';
import type { Tracking } from '../schemas/tracking.schema';

export const db = {
  distributions: new InMemoryRepository<Distribution>(),
  parcels: new InMemoryRepository<Parcel>(),
  express: new InMemoryRepository<ExpressDelivery>(),
  international: new InMemoryRepository<International>(),
  tracking: new InMemoryRepository<Tracking>()
};

