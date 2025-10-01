import { CheckCircle2, Flame, Edit2, Trash2 } from 'lucide-react'
import Button from '../Common/Button'

const HabitCard = ({ habit, onEdit, onDelete, onComplete }) => {
  const isCompletedToday = habit.lastCompletedAt && 
    new Date(habit.lastCompletedAt).toDateString() === new Date().toDateString()

  return (
    <div className="card p-6 card-hover border-l-4" style={{ borderLeftColor: habit.color || '#0ea5e9' }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-3xl">{habit.emoji || '🎯'}</span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {habit.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
              {habit.frequency}
            </span>
            <span 
              className="inline-block px-2 py-1 text-xs font-medium rounded capitalize"
              style={{ 
                backgroundColor: habit.color ? `${habit.color}20` : '#0ea5e920',
                color: habit.color || '#0ea5e9'
              }}
            >
              {habit.category || 'other'}
            </span>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={onEdit}
            className="p-2 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Edit habit"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-gray-400 hover:text-danger-600 dark:hover:text-danger-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Delete habit"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Streak */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame 
            size={20} 
            className={habit.streakCount > 0 ? 'text-warning-500' : 'text-gray-400'} 
            aria-hidden="true"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {habit.streakCount}
            </span>
            {' '}day streak
          </span>
        </div>
        {habit.bestStreak > habit.streakCount && (
          <span className="text-xs text-gray-500 dark:text-gray-500">
            Best: {habit.bestStreak}
          </span>
        )}
      </div>

      {/* Complete Button */}
      <Button
        variant={isCompletedToday ? 'secondary' : 'primary'}
        size="md"
        onClick={onComplete}
        disabled={isCompletedToday}
        className="w-full"
        icon={CheckCircle2}
      >
        {isCompletedToday ? 'Completed Today ✓' : 'Mark Complete'}
      </Button>
    </div>
  )
}

export default HabitCard
