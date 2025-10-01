import { useState, useEffect } from 'react';
import { Trophy, Award, Target, TrendingUp, Calendar, Sparkles } from 'lucide-react';
import api from '../../services/api';
import AchievementBadge from './AchievementBadge';
import LoadingSpinner from '../Common/LoadingSpinner';
import { ACHIEVEMENT_TYPES } from '../../utils/constants';

const AchievementsDisplay = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const response = await api.get('/achievements');
      setAchievements(response.data.data.achievements);
    } catch (error) {
      console.error('Failed to fetch achievements:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get all possible achievements
  const allAchievementTypes = Object.keys(ACHIEVEMENT_TYPES);
  
  // Organize achievements by category
  const streakAchievements = allAchievementTypes.filter(type => type.startsWith('streak_'));
  const habitAchievements = allAchievementTypes.filter(type => type.startsWith('habits_'));

  // Check which are new (earned in last 7 days)
  const newAchievements = achievements.filter(a => {
    const earnedDate = new Date(a.earnedAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return earnedDate > weekAgo;
  });

  const categories = [
    { id: 'all', label: 'All Achievements', icon: Trophy, count: allAchievementTypes.length },
    { id: 'streak', label: 'Streak Milestones', icon: Calendar, count: streakAchievements.length },
    { id: 'habit', label: 'Habit Builder', icon: Target, count: habitAchievements.length },
  ];

  const getFilteredAchievements = () => {
    if (selectedCategory === 'streak') return streakAchievements;
    if (selectedCategory === 'habit') return habitAchievements;
    return allAchievementTypes;
  };

  const filteredTypes = getFilteredAchievements();
  const earnedInCategory = achievements.filter(a => filteredTypes.includes(a.type)).length;

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl shadow-lg">
            <Trophy size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Your Achievements
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Track your progress and celebrate milestones
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {achievements.length}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Unlocked
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {allAchievementTypes.length - achievements.length}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Remaining
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {Math.round((achievements.length / allAchievementTypes.length) * 100)}%
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Complete
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 transition-all duration-700 ease-out relative"
            style={{ width: `${(achievements.length / allAchievementTypes.length) * 100}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse" />
          </div>
        </div>
      </div>

      {/* New Achievements Banner */}
      {newAchievements.length > 0 && (
        <div className="relative overflow-hidden bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 
          dark:from-amber-900/20 dark:via-yellow-900/20 dark:to-orange-900/20 
          border-2 border-yellow-300 dark:border-yellow-700 rounded-xl p-5 shadow-lg">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200 dark:bg-yellow-600 opacity-20 rounded-full blur-3xl" />
          <div className="relative flex items-center gap-3">
            <div className="p-2 bg-yellow-400 rounded-lg animate-bounce">
              <Sparkles size={24} className="text-yellow-900" />
            </div>
            <div>
              <p className="font-semibold text-yellow-900 dark:text-yellow-100 text-lg">
                Congratulations!
              </p>
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                You've earned {newAchievements.length} new {newAchievements.length === 1 ? 'achievement' : 'achievements'} this week
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Category Filters */}
      <div className="flex flex-wrap gap-3">
        {categories.map(category => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.id;
          const earnedCount = achievements.filter(a => {
            if (category.id === 'all') return true;
            if (category.id === 'streak') return a.type.startsWith('streak_');
            if (category.id === 'habit') return a.type.startsWith('habits_');
            return false;
          }).length;

          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200
                ${isActive 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 scale-105' 
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }
              `}
            >
              <Icon size={18} />
              <span>{category.label}</span>
              <span className={`
                px-2 py-0.5 rounded-full text-xs font-semibold
                ${isActive 
                  ? 'bg-white/20 text-white' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }
              `}>
                {earnedCount}/{category.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTypes.map(type => {
          const earned = achievements.find(a => a.type === type);
          const isNew = newAchievements.some(a => a.type === type);
          const achievementInfo = ACHIEVEMENT_TYPES[type];

          return (
            <AchievementBadge 
              key={type} 
              achievement={earned}
              achievementInfo={achievementInfo}
              type={type}
              isNew={isNew}
              isLocked={!earned}
            />
          );
        })}
      </div>

      {/* Empty State */}
      {achievements.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-flex p-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full mb-6">
            <Award size={64} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            Begin Your Journey
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            Start completing your daily habits to unlock achievements and track your progress!
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { icon: '🔥', label: '7-Day Streak' },
              { icon: '💪', label: '30-Day Streak' },
              { icon: '🎯', label: '5 Habits' },
              { icon: '🌟', label: '10 Habits' }
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Motivational Footer */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 
        border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-500 rounded-lg flex-shrink-0">
            <TrendingUp size={24} className="text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Keep Building Momentum
            </h4>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                Complete habits daily to unlock streak achievements (7, 30, 100, 365 days)
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                Create more habits to earn builder badges and expand your routine
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                Stay consistent - small daily actions lead to big achievements
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsDisplay;


