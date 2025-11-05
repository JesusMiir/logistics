import type { Request, Response } from 'express';
import { ParcelService } from '../services/parcel.service';

export const ParcelController = {
  list: async (_req: Request, res: Response) => {
    const data = await ParcelService.list();
    res.json({ success: true, data });
  }
};

