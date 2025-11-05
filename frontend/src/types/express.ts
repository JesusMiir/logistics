export type ExpressDelivery = {
  id: string;
  parcelId: string;
  priorityLevel: 'same_day' | 'next_day';
  extraFee: number;
  courierName: string;
  estimatedArrival: string;
};

