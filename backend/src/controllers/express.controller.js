import { ExpressService } from '../services/express.service.js';

export const ExpressController = {
  list: async (_req, res) => {
    const data = await ExpressService.list();
    res.json({ success: true, data });
  }
};

