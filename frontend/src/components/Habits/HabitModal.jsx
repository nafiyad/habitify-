import { useState, useEffect } from 'react'
import Modal from '../Common/Modal'
import Input from '../Common/Input'
import Button from '../Common/Button'
import { HABIT_CATEGORIES, POPULAR_EMOJIS } from '../../utils/constants'

const HabitModal = ({ isOpen, onClose, onSave, habit = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    frequency: 'daily',
    category: 'other',
    emoji: '🎯',
    color: '#0ea5e9'
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (habit) {
      setFormData({
        title: habit.title,
        frequency: habit.frequency,
        category: habit.category || 'other',
        emoji: habit.emoji || '🎯',
        color: habit.color || '#0ea5e9'
      })
    } else {
      setFormData({
        title: '',
        frequency: 'daily',
        category: 'other',
        emoji: '🎯',
        color: '#0ea5e9'
      })
    }
    setErrors({})
  }, [habit, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Auto-update color when category changes
    if (name === 'category') {
      const category = HABIT_CATEGORIES.find(c => c.value === value)
      if (category) {
        setFormData(prev => ({ 
          ...prev, 
          [name]: value,
          color: category.color,
          emoji: category.emoji
        }))
      }
    }
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleEmojiSelect = (emoji) => {
    setFormData(prev => ({ ...prev, emoji }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      await onSave(formData)
      onClose()
    } catch (error) {
      setErrors({ general: error.response?.data?.message || 'Failed to save habit' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={habit ? 'Edit Habit' : 'Create New Habit'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.general && (
          <div 
            className="p-4 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg text-danger-600 dark:text-danger-400 text-sm"
            role="alert"
          >
            {errors.general}
          </div>
        )}

        <Input
          id="title"
          name="title"
          type="text"
          label="Habit Name"
          placeholder="e.g., Morning Workout, Read for 30 minutes"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          required
          autoFocus
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label 
              htmlFor="frequency" 
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Frequency
            </label>
            <select
              id="frequency"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              className="input"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          <div>
            <label 
              htmlFor="category" 
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input"
            >
              {HABIT_CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Choose an Emoji
          </label>
          <div className="grid grid-cols-8 gap-2">
            {POPULAR_EMOJIS.map(emoji => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleEmojiSelect(emoji)}
                className={`p-2 text-2xl rounded-lg transition-all ${
                  formData.emoji === emoji
                    ? 'bg-primary-100 dark:bg-primary-900/20 scale-110'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            className="flex-1"
          >
            {habit ? 'Update Habit' : 'Create Habit'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default HabitModal
