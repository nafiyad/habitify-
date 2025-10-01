import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import api from '../services/api'
import Button from '../components/Common/Button'
import LoadingSpinner from '../components/Common/LoadingSpinner'
import HabitCard from '../components/Habits/HabitCard'
import HabitModal from '../components/Habits/HabitModal'

const HabitsPage = () => {
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)

  useEffect(() => {
    fetchHabits()
  }, [])

  const fetchHabits = async () => {
    try {
      const response = await api.get('/habits')
      setHabits(response.data.data.habits)
    } catch (error) {
      console.error('Failed to fetch habits:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddHabit = () => {
    setEditingHabit(null)
    setIsModalOpen(true)
  }

  const handleEditHabit = (habit) => {
    setEditingHabit(habit)
    setIsModalOpen(true)
  }

  const handleDeleteHabit = async (habitId) => {
    if (!confirm('Are you sure you want to delete this habit?')) return

    try {
      await api.delete(`/habits/${habitId}`)
      setHabits(habits.filter(h => h._id !== habitId))
    } catch (error) {
      console.error('Failed to delete habit:', error)
      alert('Failed to delete habit')
    }
  }

  const handleCompleteHabit = async (habitId) => {
    try {
      const response = await api.patch(`/habits/${habitId}/complete`)
      const updatedHabit = response.data.data.habit
      
      setHabits(habits.map(h => h._id === habitId ? updatedHabit : h))
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to complete habit'
      alert(message)
    }
  }

  const handleSaveHabit = async (habitData) => {
    try {
      if (editingHabit) {
        // Update existing habit
        const response = await api.put(`/habits/${editingHabit._id}`, habitData)
        const updatedHabit = response.data.data.habit
        setHabits(habits.map(h => h._id === updatedHabit._id ? updatedHabit : h))
      } else {
        // Create new habit
        const response = await api.post('/habits', habitData)
        const newHabit = response.data.data.habit
        setHabits([newHabit, ...habits])
      }
      setIsModalOpen(false)
    } catch (error) {
      console.error('Failed to save habit:', error)
      throw error
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            My Habits
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage and track your daily habits
          </p>
        </div>
        <Button
          variant="primary"
          icon={Plus}
          onClick={handleAddHabit}
          aria-label="Add new habit"
        >
          Add Habit
        </Button>
      </div>

      {/* Habits Grid */}
      {habits.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={32} className="text-primary-600 dark:text-primary-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No habits yet
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Get started by creating your first habit to track
            </p>
            <Button variant="primary" icon={Plus} onClick={handleAddHabit}>
              Create Your First Habit
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map(habit => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onEdit={() => handleEditHabit(habit)}
              onDelete={() => handleDeleteHabit(habit._id)}
              onComplete={() => handleCompleteHabit(habit._id)}
            />
          ))}
        </div>
      )}

      {/* Habit Modal */}
      <HabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveHabit}
        habit={editingHabit}
      />
    </div>
  )
}

export default HabitsPage


