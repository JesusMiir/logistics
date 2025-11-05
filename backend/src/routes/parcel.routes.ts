import { Router } from 'express';
import { ParcelController } from '../controllers/parcel.controller';

const router = Router();

router.get('/', ParcelController.list);

export default router;

