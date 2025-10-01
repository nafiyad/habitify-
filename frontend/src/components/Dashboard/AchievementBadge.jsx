import { Lock, Sparkles, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const AchievementBadge = ({ achievement, achievementInfo, type, isNew = false, isLocked = false }) => {
  const getBadgeColor = (type) => {
    if (type.startsWith('streak_7')) return {
      gradient: 'from-orange-500 to-red-500',
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      border: 'border-orange-200 dark:border-orange-800',
      text: 'text-orange-600 dark:text-orange-400'
    };
    if (type.startsWith('streak_30')) return {
      gradient: 'from-green-500 to-emerald-600',
      bg: 'bg-green-50 dark:bg-green-900/20',
      border: 'border-green-200 dark:border-green-800',
      text: 'text-green-600 dark:text-green-400'
    };
    if (type.startsWith('streak_100')) return {
      gradient: 'from-purple-500 to-indigo-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      border: 'border-purple-200 dark:border-purple-800',
      text: 'text-purple-600 dark:text-purple-400'
    };
    if (type.startsWith('streak_365')) return {
      gradient: 'from-pink-500 to-red-600',
      bg: 'bg-pink-50 dark:bg-pink-900/20',
      border: 'border-pink-200 dark:border-pink-800',
      text: 'text-pink-600 dark:text-pink-400'
    };
    if (type.startsWith('habits_')) return {
      gradient: 'from-blue-500 to-cyan-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      border: 'border-blue-200 dark:border-blue-800',
      text: 'text-blue-600 dark:text-blue-400'
    };
    return {
      gradient: 'from-gray-400 to-gray-600',
      bg: 'bg-gray-50 dark:bg-gray-900/20',
      border: 'border-gray-200 dark:border-gray-800',
      text: 'text-gray-600 dark:text-gray-400'
    };
  };

  const colors = getBadgeColor(type);

  if (isLocked) {
    return (
      <div className="group relative bg-white dark:bg-gray-800 rounded-xl border-2 border-dashed 
        border-gray-300 dark:border-gray-700 p-6 hover:border-gray-400 dark:hover:border-gray-600
        transition-all duration-300 hover:shadow-md">
        {/* Locked Content */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700/50 
              flex items-center justify-center">
              <Lock size={28} className="text-gray-400 dark:text-gray-600" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <span className="text-3xl grayscale">{achievementInfo.icon}</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h4 className="font-semibold text-gray-500 dark:text-gray-500 text-sm">
              {achievementInfo.title}
            </h4>
            <p className="text-xs text-gray-400 dark:text-gray-600">
              Locked
            </p>
          </div>
        </div>

        {/* Hover Tooltip */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 
          group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
          <div className="bg-gray-900 dark:bg-gray-800 text-white text-xs rounded-lg px-3 py-2 
            whitespace-nowrap shadow-xl border border-gray-700">
            Keep going to unlock!
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1">
              <div className="w-2 h-2 bg-gray-900 dark:bg-gray-800 border-r border-b 
                border-gray-700 transform rotate-45" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative group bg-white dark:bg-gray-800 rounded-xl border-2 ${colors.border} 
      p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-default
      ${isNew ? 'ring-2 ring-yellow-400 ring-offset-2 dark:ring-offset-gray-900' : ''}`}>
      
      {/* Background Gradient Glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-5 rounded-xl`} />
      
      {/* New Badge */}
      {isNew && (
        <div className="absolute -top-2 -right-2 px-2.5 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 
          rounded-full shadow-lg flex items-center gap-1 animate-pulse">
          <Sparkles size={12} className="text-yellow-900" />
          <span className="text-xs font-bold text-yellow-900">NEW</span>
        </div>
      )}

      {/* Content */}
      <div className="relative flex flex-col items-center text-center space-y-4">
        {/* Icon Badge */}
        <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${colors.gradient} 
          flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.gradient} 
            opacity-50 blur-md group-hover:opacity-75 transition-opacity`} />
          <span className="relative text-4xl filter drop-shadow-lg">
            {achievement.icon}
          </span>
        </div>

        {/* Text Content */}
        <div className="space-y-2">
          <h4 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-tight">
            {achievement.title}
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
            {achievement.description}
          </p>
        </div>

        {/* Earned Date */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 ${colors.bg} rounded-lg`}>
          <Calendar size={12} className={colors.text} />
          <span className={`text-xs font-medium ${colors.text}`}>
            {format(new Date(achievement.earnedAt), 'MMM d, yyyy')}
          </span>
        </div>
      </div>

      {/* Shine Effect on Hover */}
      <div className="absolute inset-0 rounded-xl overflow-hidden opacity-0 
        group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
          transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
    </div>
  );
};

export default AchievementBadge;


