import { Router } from 'express';
import { requireFirebaseAuth } from '../middleware/auth.middleware.js';

const router = Router();

// Endpoint to verify user's Firebase token and get server confirmation
router.get('/me', requireFirebaseAuth, (req, res) => {
  return res.status(200).json({
    status: 'authenticated',
    user: req.user
  });
});

export default router;
