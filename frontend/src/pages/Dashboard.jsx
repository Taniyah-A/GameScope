
import { useCallback, useEffect, useState } from 'react'
import {
  getDashboardOverview,
  getAllGameAnalytics,
  getGameTrends,
  logoutDashboard,
} from '../services/api'

import { games } from '../data/games'
import GameSentimentChart from '../components/GameSentimentChart'
import SentimentDistributionChart from '../components/SentimentDistributionChart'
import SentimentTrendsChart from '../components/SentimentTrendsChart'
import RecentReviews from '../components/RecentReviews'

function Dashboard({ onLogout }) {
  const [overview, setOverview] = useState(null)
  const [gameAnalytics, setGameAnalytics] = useState([])
  const [selectedGameId, setSelectedGameId] = useState('game-001')
  const [trends, setTrends] = useState([])
  const [loading, setLoading] = useState(true)
  const [trendsLoading, setTrendsLoading] = useState(false)
  const [error, setError] = useState('')
  const [trendsError, setTrendsError] = useState('')

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const [overviewData, analyticsData] = await Promise.all([
        getDashboardOverview(),
        getAllGameAnalytics(),
      ])

      setOverview(overviewData)
      setGameAnalytics(analyticsData.games || [])
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function fetchDashboard() {
      try {
        setLoading(true)
        setError('')

        const [overviewData, analyticsData] = await Promise.all([
          getDashboardOverview(),
          getAllGameAnalytics(),
        ])

        if (!cancelled) {
          setOverview(overviewData)
          setGameAnalytics(analyticsData.games || [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load dashboard data.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchDashboard()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function fetchTrends() {
      try {
        setTrendsLoading(true)
        setTrendsError('')

        const response = await getGameTrends(selectedGameId)

        if (!cancelled) {
          setTrends(response.daily_trends || [])
        }
      } catch (err) {
        if (!cancelled) {
          setTrends([])
          setTrendsError(err.message || 'Unable to load sentiment trends.')
        }
      } finally {
        if (!cancelled) {
          setTrendsLoading(false)
        }
      }
    }

    fetchTrends()

    return () => {
      cancelled = true
    }
  }, [selectedGameId])

  async function handleLogout() {
    try {
      await logoutDashboard()
      onLogout()
    } catch (err) {
      setError(err.message || 'Unable to log out.')
    }
  }

  if (loading) {
    return (
      <main className="dashboard-page">
        <p className="dashboard-status">Loading dashboard...</p>
      </main>
    )
  }

  if (error && !overview) {
    return (
      <main className="dashboard-page">
        <p className="dashboard-status error">{error}</p>
        <button className="dashboard-refresh-button" onClick={loadDashboard}>
          Try Again
        </button>
      </main>
    )
  }

  const metrics = [
    { label: 'Total Games', value: overview?.total_games ?? 0 },
    { label: 'Total Reviews', value: overview?.total_reviews ?? 0 },
    { label: 'Positive Reviews', value: overview?.positive_reviews ?? 0 },
    { label: 'Negative Reviews', value: overview?.negative_reviews ?? 0 },
    {
      label: 'Positive Sentiment',
      value: `${overview?.positive_percentage ?? 0}%`,
    },
    {
      label: 'Average Confidence',
      value: `${((overview?.average_confidence ?? 0) * 100).toFixed(1)}%`,
    },
  ]

  const availableGames = games.filter((game) =>
    gameAnalytics.some((item) => item.game_id === game.id)
  )

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Analytics Dashboard</h1>
          <p>Monitor game reviews and sentiment analysis.</p>
        </div>

        <div className="dashboard-header-actions">
          <button
            className="dashboard-refresh-button"
            onClick={loadDashboard}
          >
            Refresh
          </button>

          <button
            className="dashboard-logout-button"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </div>

      {error && (
        <p className="dashboard-status error">{error}</p>
      )}

      <section className="dashboard-metrics-grid">
        {metrics.map((metric) => (
          <div className="dashboard-metric-card" key={metric.label}>
            <div className="dashboard-metric-top">
              <span>{metric.label}</span>
            </div>
            <h2>{metric.value}</h2>
          </div>
        ))}
      </section>

        <div className="dashboard-charts-grid">
        <section className="dashboard-insight-panel">
            <div className="dashboard-section-heading">
            <div>
                <h2>Overall Sentiment Distribution</h2>
                <p>Breakdown of positive and negative reviews.</p>
            </div>
            </div>

            <SentimentDistributionChart overview={overview} />
        </section>

        <section className="dashboard-insight-panel">
            <div className="dashboard-section-heading">
            <div>
                <h2>Sentiment by Game</h2>
                <p>Positive and negative review counts for each game.</p>
            </div>
            </div>

            <GameSentimentChart data={gameAnalytics} />
        </section>
        </div>

      <section className="dashboard-insight-panel">
        <div className="dashboard-section-heading">
          <div>
            <h2>Sentiment Trends Over Time</h2>
            <p>Daily positive and negative reviews over the last 30 days.</p>
          </div>

          <select
            value={selectedGameId}
            onChange={(event) => setSelectedGameId(event.target.value)}
            className="dashboard-game-select"
          >
            {availableGames.map((game) => (
              <option key={game.id} value={game.id}>
                {game.title}
              </option>
            ))}
          </select>
        </div>

        {trendsLoading ? (
          <p className="dashboard-status">Loading sentiment trends...</p>
        ) : trendsError ? (
          <p className="dashboard-status error">{trendsError}</p>
        ) : (
          <SentimentTrendsChart data={trends} />
        )}
      </section>
      <RecentReviews />
    </main>
  )
}

export default Dashboard