import { Router } from 'express';
import { requireDemoAdmin } from '../middleware/adminAuth.js';
import { getDbStatus } from '../config/db.js';

const router = Router();

router.post('/verify', requireDemoAdmin, (req, res) => {
  res.status(200).json({
    success: true,
    mode: 'demo-admin',
    message: 'Demo admin access verified.',
    database: getDbStatus(),
  });
});

export default router;
