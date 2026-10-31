import { Router } from 'express';
import * as auth from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rate-limit.js';
import { validateBody } from '../middleware/validate.js';
import { changePasswordSchema } from '../validators/admin.validators.js';
import { loginSchema } from '../validators/public.validators.js';

export const authRoutes = Router();

authRoutes.post('/login', loginLimiter, validateBody(loginSchema), auth.login);
authRoutes.post('/logout', auth.logout);
// Session probe: answers 200 with user: null when signed out, so the admin app can check quietly
authRoutes.get('/me', async (req, res) => {
  try {
    await requireAuth(req, res, () => undefined);
  } catch {
    return res.json({ user: null });
  }
  auth.me(req, res);
});
authRoutes.post('/change-password', requireAuth, validateBody(changePasswordSchema), auth.changePassword);
