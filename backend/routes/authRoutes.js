import express from 'express';
import jwt from 'jsonwebtoken';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', (req, res) => {
  const { email = '', password = '' } = req.body || {};

  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';

  if (email.trim().toLowerCase() !== adminEmail || password !== adminPassword) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password. Please try again.',
    });
  }

  const token = jwt.sign(
    { email: adminEmail, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    success: true,
    token,
    admin: { email: adminEmail },
  });
});

router.get('/verify', requireAdmin, (req, res) => {
  return res.json({
    valid: true,
    admin: { email: req.admin.email },
  });
});

export default router;
