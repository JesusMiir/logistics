import { ParcelService } from '../services/parcel.service.js';

export const ParcelController = {
  list: async (_req, res) => {
    const data = await ParcelService.list();
    res.json({ success: true, data });
  }
};

