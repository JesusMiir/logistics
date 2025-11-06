import { Router } from 'express';
import { TrackingController } from '../controllers/tracking.controller.js';

const router = Router();

router.get('/parcel/:parcelId', TrackingController.listByParcel);

export default router;

