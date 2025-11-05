import { db } from '../index';
import type { International } from '../entities/International.entity';

export const InternationalRepository = db.international;

export type { International };

