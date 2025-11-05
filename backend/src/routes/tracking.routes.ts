import { Router } from 'express';
import { TrackingController } from '../controllers/tracking.controller';

const router = Router();

router.get('/parcel/:parcelId', TrackingController.listByParcel);

export default router;

