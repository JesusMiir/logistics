import type { Request, Response } from 'express';
import { ExpressService } from '../services/express.service';

export const ExpressController = {
  list: async (_req: Request, res: Response) => {
    const data = await ExpressService.list();
    res.json({ success: true, data });
  }
};

