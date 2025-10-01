import Achievement from '../models/Achievement.model.js';

// @desc    Get all achievements for user
// @route   GET /api/achievements
// @access  Private
export const getAchievements = async (req, res, next) => {
  try {
    const achievements = await Achievement.find({ userId: req.user._id })
      .sort({ earnedAt: -1 })
      .populate('habitId', 'title');

    res.status(200).json({
      status: 'success',
      results: achievements.length,
      data: { achievements }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get achievement stats
// @route   GET /api/achievements/stats
// @access  Private
export const getAchievementStats = async (req, res, next) => {
  try {
    const achievements = await Achievement.find({ userId: req.user._id });

    const stats = {
      total: achievements.length,
      streakAchievements: achievements.filter(a => a.type.startsWith('streak_')).length,
      habitAchievements: achievements.filter(a => a.type.startsWith('habits_')).length,
      recentAchievements: achievements.slice(0, 3)
    };

    res.status(200).json({
      status: 'success',
      data: { stats }
    });
  } catch (error) {
    next(error);
  }
};


