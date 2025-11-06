import { DistributionService } from '../services/distribution.service.js';

export const DistributionController = {
  list: async (_req, res) => {
    const data = await DistributionService.list();
    res.json({ success: true, data });
  }
};

