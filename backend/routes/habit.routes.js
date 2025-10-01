import express from 'express';
import {
  getHabits,
  getHabit,
  createHabit,
  updateHabit,
  deleteHabit,
  completeHabit,
  getHabitStats
} from '../controllers/habit.controller.js';
import { validate, habitSchema, habitUpdateSchema } from '../utils/validators.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// Stats route (must be before /:id)
router.get('/stats', getHabitStats);

router.route('/')
  .get(getHabits)
  .post(validate(habitSchema), createHabit);

router.route('/:id')
  .get(getHabit)
  .put(validate(habitUpdateSchema), updateHabit)
  .delete(deleteHabit);

router.patch('/:id/complete', completeHabit);

export default router;


