import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { createPlan } from '../controllers/plans.controller.js';
const router = Router();

router.post('/', authMiddleware, createPlan);

export default router;