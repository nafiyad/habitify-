import express from 'express';
import { register, login, getMe } from '../controllers/auth.controller.js';
import { validate, registerSchema, loginSchema } from '../utils/validators.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/me', protect, getMe);

export default router;


