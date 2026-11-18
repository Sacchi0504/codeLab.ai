import { Router } from 'express';
import { handleGenerateCode, handleGetModels, handleGetUsage } from '../controllers/ai.controller.js';
import { requireFirebaseAuth } from '../middleware/auth.middleware.js';

const router = Router();

// Model registry endpoint (public to authenticated users)
router.get('/models', handleGetModels);

// Code generation (protected by Firebase Auth)
router.post('/generate', requireFirebaseAuth, handleGenerateCode);

// AI usage inquiry (protected)
router.get('/usage', requireFirebaseAuth, handleGetUsage);

export default router;
