import { InternationalService } from '../services/international.service.js';

export const InternationalController = {
  list: async (_req, res) => {
    const data = await InternationalService.list();
    res.json({ success: true, data });
  }
};

