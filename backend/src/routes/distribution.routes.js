import { Router } from 'express';
import { DistributionController } from '../controllers/distribution.controller.js';

const router = Router();

router.get('/', DistributionController.list);

export default router;

