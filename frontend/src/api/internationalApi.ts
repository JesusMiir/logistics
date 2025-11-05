import { api } from './client';
import type { International } from '../types/international';

export async function listInternational(): Promise<International[]> {
  const { data } = await api.get('/international');
  return data.data;
}

