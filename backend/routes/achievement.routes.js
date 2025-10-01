import express from 'express';
import { getAchievements, getAchievementStats } from '../controllers/achievement.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/stats', getAchievementStats);
router.get('/', getAchievements);

export default router;


