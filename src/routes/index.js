import { Router } from 'express';
import leituraRoutes from './leituraRoutes.js';

const router = Router();

router.use('/leituras', leituraRoutes);

export default router;