import { Router } from 'express';
import { ExpressController } from '../controllers/express.controller';

const router = Router();

router.get('/', ExpressController.list);

export default router;

