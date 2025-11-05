import { randomUUID } from 'crypto';

export const createId = () => randomUUID();

export function nowIso() {
  return new Date().toISOString();
}

