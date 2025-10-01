import { useState, useEffect } from 'react';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';

const HeatmapCalendar = ({ habits }) => {
  const [heatmapData, setHeatmapData] = useState([]);
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    generateHeatmapData();
  }, [habits]);

  const generateHeatmapData = () => {
    const days = 84; // 12 weeks
    const data = [];
    const today = startOfDay(new Date());

    // Create array of last 84 days
    for (let i = days - 1; i >= 0; i--) {
      const date = startOfDay(subDays(today, i));
      
      // Count completions on this day
      let count = 0;
      habits.forEach(habit => {
        if (habit.completionHistory) {
          habit.completionHistory.forEach(completion => {
            const completionDate = startOfDay(new Date(completion.completedAt));
            if (isSameDay(completionDate, date)) {
              count++;
            }
          });
        }
      });

      data.push({
        date,
        count,
        dateString: format(date, 'MMM d, yyyy')
      });
    }

    setHeatmapData(data);
  };

  const getColorIntensity = (count) => {
    if (count === 0) return 'bg-gray-100 dark:bg-gray-800';
    if (count === 1) return 'bg-green-200 dark:bg-green-900/40';
    if (count === 2) return 'bg-green-400 dark:bg-green-700/60';
    if (count === 3) return 'bg-green-500 dark:bg-green-600/80';
    return 'bg-green-600 dark:bg-green-500';
  };

  // Group days by week
  const weeks = [];
  for (let i = 0; i < heatmapData.length; i += 7) {
    weeks.push(heatmapData.slice(i, i + 7));
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Consistency Calendar
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800" />
            <div className="w-3 h-3 rounded-sm bg-green-200 dark:bg-green-900/40" />
            <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-700/60" />
            <div className="w-3 h-3 rounded-sm bg-green-500 dark:bg-green-600/80" />
            <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500" />
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`w-3 h-3 rounded-sm ${getColorIntensity(day.count)} transition-all hover:ring-2 hover:ring-primary-500 cursor-pointer`}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  title={`${day.dateString}: ${day.count} ${day.count === 1 ? 'habit' : 'habits'} completed`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {hoveredDay && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg shadow-lg whitespace-nowrap z-10">
          <div className="font-semibold">{hoveredDay.dateString}</div>
          <div>
            {hoveredDay.count} {hoveredDay.count === 1 ? 'habit' : 'habits'} completed
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
            <div className="w-2 h-2 bg-gray-900 dark:bg-gray-700 transform rotate-45" />
          </div>
        </div>
      )}

      {/* Month labels */}
      <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-500">
        <span>{format(subDays(new Date(), 84), 'MMM')}</span>
        <span>{format(subDays(new Date(), 56), 'MMM')}</span>
        <span>{format(subDays(new Date(), 28), 'MMM')}</span>
        <span>{format(new Date(), 'MMM')}</span>
      </div>
    </div>
  );
};

export default HeatmapCalendar;


