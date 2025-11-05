import { api } from './client';
import type { Parcel } from '../types/parcel';

export async function listParcels(): Promise<Parcel[]> {
  const { data } = await api.get('/parcel');
  return data.data;
}

