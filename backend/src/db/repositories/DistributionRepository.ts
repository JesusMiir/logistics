import { db } from '../index';
import type { Distribution } from '../entities/Distribution.entity';

export const DistributionRepository = db.distributions;

export type { Distribution };

