import { Router } from 'express';
import { InternationalController } from '../controllers/international.controller';

const router = Router();

router.get('/', InternationalController.list);

export default router;

