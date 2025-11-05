import { useCallback } from 'react';
import { useFetch } from './useFetch';
import { listTracking } from '../api/trackingApi';

export function useTracking(parcelId: string) {
  const fetcher = useCallback(() => listTracking(parcelId), [parcelId]);
  return useFetch(fetcher);
}

