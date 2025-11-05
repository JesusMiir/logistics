export type Parcel = {
  id: string;
  trackingCode: string;
  senderName: string;
  receiverName: string;
  originAddress: string;
  destinationAddress: string;
  weight: number;
  price: number;
  status: 'pending' | 'in_transit' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
};

