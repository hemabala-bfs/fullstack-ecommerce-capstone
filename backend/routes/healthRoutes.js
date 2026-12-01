import { Router } from 'express';
import { getDbStatus } from '../config/db.js';

const router = Router();

router.get('/', (req, res) => {
  const db = getDbStatus();
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'ShopSphere API',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    database: db,
  });
});

export default router;
