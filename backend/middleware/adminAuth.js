import crypto from 'node:crypto';

const DEFAULT_DEMO_PASSCODE = 'shopsphere-demo-2026';

export function getExpectedPasscode() {
  return process.env.ADMIN_PASSCODE || DEFAULT_DEMO_PASSCODE;
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function extractAdminPasscode(req) {
  const headerPasscode = req.headers['x-admin-passcode'];
  if (typeof headerPasscode === 'string' && headerPasscode.trim()) {
    return headerPasscode.trim();
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }

  return '';
}

export function requireDemoAdmin(req, res, next) {
  const provided = extractAdminPasscode(req);
  const expected = getExpectedPasscode();

  if (!provided || !safeEqual(provided, expected)) {
    return res.status(401).json({
      success: false,
      message: 'Demo admin authentication required. Provide a valid x-admin-passcode header.',
    });
  }

  next();
}
