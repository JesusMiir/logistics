import type { Request, Response } from 'express';
import { InternationalService } from '../services/international.service';

export const InternationalController = {
  list: async (_req: Request, res: Response) => {
    const data = await InternationalService.list();
    res.json({ success: true, data });
  }
};

