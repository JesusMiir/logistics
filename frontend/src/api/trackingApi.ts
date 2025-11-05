import { api } from './client';
import type { Tracking } from '../types/tracking';

export async function listTracking(parcelId: string): Promise<Tracking[]> {
  const { data } = await api.get(`/tracking/parcel/${parcelId}`);
  return data.data;
}

