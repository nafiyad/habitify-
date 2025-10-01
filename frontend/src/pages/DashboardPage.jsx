import { useState, useEffect } from 'react'
import { Target, TrendingUp, Flame, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import LoadingSpinner from '../components/Common/LoadingSpinner'
import StatsCard from '../components/Dashboard/StatsCard'
import WeeklyChart from '../components/Dashboard/WeeklyChart'
import HeatmapCalendar from '../components/Dashboard/HeatmapCalendar'
import AchievementsDisplay from '../components/Dashboard/AchievementsDisplay'

const DashboardPage = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [statsResponse, habitsResponse] = await Promise.all([
        api.get('/habits/stats'),
        api.get('/habits')
      ])
      setStats(statsResponse.data.data.stats)
      setHabits(habitsResponse.data.data.habits)
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Here's your habit tracking progress
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Habits"
          value={stats?.totalHabits || 0}
          icon={Target}
          color="primary"
        />
        <StatsCard
          title="Active Streaks"
          value={stats?.activeStreaks || 0}
          icon={Flame}
          color="warning"
        />
        <StatsCard
          title="Longest Streak"
          value={stats?.longestStreak || 0}
          icon={TrendingUp}
          color="success"
          suffix="days"
        />
        <StatsCard
          title="Completed Today"
          value={stats?.completedToday || 0}
          icon={CheckCircle2}
          color="success"
        />
      </div>

      {/* Achievements Section */}
      <div className="card p-6">
        <AchievementsDisplay />
      </div>

      {/* Grid Layout for Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Chart */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
            Weekly Progress
          </h2>
          <WeeklyChart data={stats?.weeklyProgress || []} />
        </div>

        {/* Heatmap Calendar */}
        <div className="card p-6">
          <HeatmapCalendar habits={habits} />
        </div>
      </div>

      {/* Quick Tips */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          💡 Quick Tips
        </h2>
        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
          <li className="flex items-start gap-2">
            <CheckCircle2 size={20} className="text-success-500 mt-0.5 flex-shrink-0" />
            <span>Check off your habits daily to build streaks and earn achievements</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 size={20} className="text-success-500 mt-0.5 flex-shrink-0" />
            <span>Watch your consistency calendar fill up with green squares!</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 size={20} className="text-success-500 mt-0.5 flex-shrink-0" />
            <span>Earn badges at 7, 30, 100, and 365-day streaks</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default DashboardPage
