import { Router } from 'express';
import parcelRoutes from './parcel.routes.js';
import expressRoutes from './express.routes.js';
import internationalRoutes from './international.routes.js';
import trackingRoutes from './tracking.routes.js';
import distributionRoutes from './distribution.routes.js';

const router = Router();

router.use('/parcel', parcelRoutes);
router.use('/express', expressRoutes);
router.use('/international', internationalRoutes);
router.use('/tracking', trackingRoutes);
router.use('/distribution', distributionRoutes);

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

export default router;

