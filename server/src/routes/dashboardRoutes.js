import { Router } from 'express';
import { fetchStats } from '../controllers/dashboardController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/stats', protect, fetchStats);

export default router;

