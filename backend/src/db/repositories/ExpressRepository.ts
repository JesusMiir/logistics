import { db } from '../index';
import type { ExpressDelivery } from '../entities/ExpressDelivery.entity';

export const ExpressRepository = db.express;

export type { ExpressDelivery };

