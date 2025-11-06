import { Router } from 'express';
import { ExpressController } from '../controllers/express.controller.js';

const router = Router();

router.get('/', ExpressController.list);

export default router;

