import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: [true, 'Habit title is required'],
    trim: true,
    minlength: [1, 'Title must be at least 1 character'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly'],
    default: 'daily'
  },
  category: {
    type: String,
    enum: ['health', 'productivity', 'learning', 'mindfulness', 'social', 'finance', 'other'],
    default: 'other'
  },
  color: {
    type: String,
    default: '#0ea5e9'
  },
  emoji: {
    type: String,
    default: '🎯'
  },
  streakCount: {
    type: Number,
    default: 0,
    min: 0
  },
  bestStreak: {
    type: Number,
    default: 0,
    min: 0
  },
  lastCompletedAt: {
    type: Date,
    default: null
  },
  completionHistory: [{
    completedAt: {
      type: Date,
      required: true
    },
    note: {
      type: String,
      maxlength: 500
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for efficient queries
habitSchema.index({ userId: 1, createdAt: -1 });

// Method to calculate if streak should continue
habitSchema.methods.shouldResetStreak = function() {
  if (!this.lastCompletedAt) return false;
  
  const now = new Date();
  const lastCompleted = new Date(this.lastCompletedAt);
  const hoursSinceCompletion = (now - lastCompleted) / (1000 * 60 * 60);
  
  if (this.frequency === 'daily') {
    // Reset if more than 48 hours (allowing 1 missed day)
    return hoursSinceCompletion > 48;
  } else if (this.frequency === 'weekly') {
    // Reset if more than 14 days (allowing 1 missed week)
    return hoursSinceCompletion > (14 * 24);
  }
  
  return false;
};

// Method to check if already completed today
habitSchema.methods.isCompletedToday = function() {
  if (!this.lastCompletedAt) return false;
  
  const now = new Date();
  const lastCompleted = new Date(this.lastCompletedAt);
  
  // Check if both dates are on the same day
  return now.toDateString() === lastCompleted.toDateString();
};

const Habit = mongoose.model('Habit', habitSchema);

export default Habit;
