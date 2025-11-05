import { db } from '../index';
import type { Parcel } from '../entities/Parcel.entity';

export const ParcelRepository = db.parcels;

export type { Parcel };

