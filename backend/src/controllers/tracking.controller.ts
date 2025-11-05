import type { Request, Response } from 'express';
import { TrackingService } from '../services/tracking.service';

export const TrackingController = {
  listByParcel: async (req: Request, res: Response) => {
    const data = await TrackingService.listByParcel(req.params.parcelId);
    res.json({ success: true, data });
  }
};

