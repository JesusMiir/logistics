export type Tracking = {
  id: string;
  parcelId: string;
  location: string;
  status: 'picked_up' | 'in_transit' | 'arrived_hub' | 'out_for_delivery' | 'delivered';
  timestamp: string;
};

