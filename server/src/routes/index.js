import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

// Every feature router gets mounted here as we build it,
// e.g. router.use('/products', productRoutes) in Phase 4.
router.use('/health', healthRoutes);

export default router;