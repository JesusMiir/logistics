import { db } from '../index';
import type { Tracking } from '../entities/Tracking.entity';

export const TrackingRepository = db.tracking;

export type { Tracking };

