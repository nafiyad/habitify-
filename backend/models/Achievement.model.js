import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['streak_7', 'streak_30', 'streak_100', 'streak_365', 'habits_5', 'habits_10', 'perfect_week', 'perfect_month', 'early_bird', 'night_owl'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: '🏆'
  },
  earnedAt: {
    type: Date,
    default: Date.now
  },
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit'
  }
}, {
  timestamps: true
});

// Index for efficient queries
achievementSchema.index({ userId: 1, type: 1 }, { unique: true });

const Achievement = mongoose.model('Achievement', achievementSchema);

export default Achievement;


