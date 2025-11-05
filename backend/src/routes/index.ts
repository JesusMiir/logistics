import { Router } from 'express';
import parcelRoutes from './parcel.routes';
import expressRoutes from './express.routes';
import internationalRoutes from './international.routes';
import trackingRoutes from './tracking.routes';
import distributionRoutes from './distribution.routes';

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

