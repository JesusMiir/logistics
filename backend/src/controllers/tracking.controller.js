import { TrackingService } from '../services/tracking.service.js';

export const TrackingController = {
  listByParcel: async (req, res) => {
    const data = await TrackingService.listByParcel(req.params.parcelId);
    res.json({ success: true, data });
  }
};

