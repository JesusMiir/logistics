import { api } from './client';
import type { ExpressDelivery } from '../types/express';

export async function listExpress(): Promise<ExpressDelivery[]> {
  const { data } = await api.get('/express');
  return data.data;
}

