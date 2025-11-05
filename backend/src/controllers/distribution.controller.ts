import type { Request, Response } from 'express';
import { DistributionService } from '../services/distribution.service';

export const DistributionController = {
  list: async (_req: Request, res: Response) => {
    const data = await DistributionService.list();
    res.json({ success: true, data });
  }
};

