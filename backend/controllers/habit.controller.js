import Habit from '../models/Habit.model.js';
import Achievement from '../models/Achievement.model.js';

// @desc    Get all habits for user
// @route   GET /api/habits
// @access  Private
export const getHabits = async (req, res, next) => {
  try {
    const habits = await Habit.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      results: habits.length,
      data: { habits }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single habit
// @route   GET /api/habits/:id
// @access  Private
export const getHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        status: 'error',
        message: 'Habit not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { habit }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new habit
// @route   POST /api/habits
// @access  Private
export const createHabit = async (req, res, next) => {
  try {
    const { title, frequency, category, color, emoji } = req.body;

    const habit = await Habit.create({
      userId: req.user._id,
      title,
      frequency: frequency || 'daily',
      category: category || 'other',
      color: color || '#0ea5e9',
      emoji: emoji || '🎯'
    });

    // Check for achievements
    await checkHabitCountAchievements(req.user._id);

    res.status(201).json({
      status: 'success',
      message: 'Habit created successfully',
      data: { habit }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update habit
// @route   PUT /api/habits/:id
// @access  Private
export const updateHabit = async (req, res, next) => {
  try {
    const { title, frequency, category, color, emoji } = req.body;

    let habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        status: 'error',
        message: 'Habit not found'
      });
    }

    // Update fields
    if (title) habit.title = title;
    if (frequency) habit.frequency = frequency;
    if (category) habit.category = category;
    if (color) habit.color = color;
    if (emoji) habit.emoji = emoji;

    await habit.save();

    res.status(200).json({
      status: 'success',
      message: 'Habit updated successfully',
      data: { habit }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete habit
// @route   DELETE /api/habits/:id
// @access  Private
export const deleteHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        status: 'error',
        message: 'Habit not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Habit deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark habit as complete
// @route   PATCH /api/habits/:id/complete
// @access  Private
export const completeHabit = async (req, res, next) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!habit) {
      return res.status(404).json({
        status: 'error',
        message: 'Habit not found'
      });
    }

    // Check if already completed today
    if (habit.isCompletedToday()) {
      return res.status(400).json({
        status: 'error',
        message: 'Habit already completed today'
      });
    }

    // Check if streak should be reset
    if (habit.shouldResetStreak()) {
      habit.streakCount = 0;
    }

    // Increment streak and update completion
    habit.streakCount += 1;
    habit.lastCompletedAt = new Date();
    habit.completionHistory.push({ completedAt: new Date() });

    // Update best streak
    if (habit.streakCount > habit.bestStreak) {
      habit.bestStreak = habit.streakCount;
    }

    await habit.save();

    // Check for streak achievements
    await checkStreakAchievements(req.user._id, habit.streakCount, habit._id);

    res.status(200).json({
      status: 'success',
      message: 'Habit completed! 🎉',
      data: { habit }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get habit statistics
// @route   GET /api/habits/stats
// @access  Private
export const getHabitStats = async (req, res, next) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });

    const stats = {
      totalHabits: habits.length,
      activeStreaks: habits.filter(h => h.streakCount > 0).length,
      longestStreak: Math.max(...habits.map(h => h.streakCount), 0),
      completedToday: habits.filter(h => h.isCompletedToday()).length,
      weeklyProgress: calculateWeeklyProgress(habits)
    };

    res.status(200).json({
      status: 'success',
      data: { stats }
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to calculate weekly progress
function calculateWeeklyProgress(habits) {
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  const dailyCompletions = Array(7).fill(0);

  habits.forEach(habit => {
    habit.completionHistory.forEach(completion => {
      const completionDate = new Date(completion.completedAt);
      if (completionDate >= weekAgo && completionDate <= today) {
        const dayIndex = Math.floor((today - completionDate) / (24 * 60 * 60 * 1000));
        if (dayIndex >= 0 && dayIndex < 7) {
          dailyCompletions[6 - dayIndex]++;
        }
      }
    });
  });

  return dailyCompletions;
}

// Helper function to check and award streak achievements
async function checkStreakAchievements(userId, streakCount, habitId) {
  const achievements = [];

  if (streakCount === 7) {
    achievements.push({
      userId,
      type: 'streak_7',
      title: '7-Day Warrior',
      description: 'Completed a habit for 7 days straight!',
      icon: '🔥',
      habitId
    });
  }

  if (streakCount === 30) {
    achievements.push({
      userId,
      type: 'streak_30',
      title: '30-Day Champion',
      description: 'Amazing! 30 days of consistency!',
      icon: '💪',
      habitId
    });
  }

  if (streakCount === 100) {
    achievements.push({
      userId,
      type: 'streak_100',
      title: '100-Day Legend',
      description: 'Incredible dedication! 100 days!',
      icon: '👑',
      habitId
    });
  }

  if (streakCount === 365) {
    achievements.push({
      userId,
      type: 'streak_365',
      title: 'Year-Long Master',
      description: 'Unbelievable! A full year of consistency!',
      icon: '🏆',
      habitId
    });
  }

  // Award achievements (skip if already earned)
  for (const achievement of achievements) {
    try {
      await Achievement.create(achievement);
    } catch (error) {
      // Ignore duplicate key errors (already earned)
      if (error.code !== 11000) {
        console.error('Error creating achievement:', error);
      }
    }
  }
}

// Helper function to check habit count achievements
async function checkHabitCountAchievements(userId) {
  const habitCount = await Habit.countDocuments({ userId });
  const achievements = [];

  if (habitCount === 5) {
    achievements.push({
      userId,
      type: 'habits_5',
      title: 'Habit Builder',
      description: 'Created 5 habits!',
      icon: '🎯'
    });
  }

  if (habitCount === 10) {
    achievements.push({
      userId,
      type: 'habits_10',
      title: 'Habit Master',
      description: 'Created 10 habits! You\'re on fire!',
      icon: '🌟'
    });
  }

  // Award achievements
  for (const achievement of achievements) {
    try {
      await Achievement.create(achievement);
    } catch (error) {
      if (error.code !== 11000) {
        console.error('Error creating achievement:', error);
      }
    }
  }
}
