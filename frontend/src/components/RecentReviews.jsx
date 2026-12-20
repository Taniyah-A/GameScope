import { useEffect, useState } from 'react'
import { getRecentReviews } from '../services/api'
import { games } from '../data/games'

import { RefreshCw, Download } from 'lucide-react'

function formatDate(dateString) {
  if (!dateString) return 'Unknown'

  return new Date(dateString).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatConfidence(confidence) {
  if (typeof confidence !== 'number') return '—'

  return `${(confidence * 100).toFixed(1)}%`
}

function exportReviewsToCSV(reviews, gameId, currentPage) {
  const headers = [
    'Review ID',
    'Review',
    'Sentiment',
    'Confidence',
    'Date',
  ]

  const rows = reviews.map((review) => [
    review.review_id,
    review.review_text,
    review.sentiment,
    `${(review.confidence * 100).toFixed(1)}%`,
    review.created_at,
  ])

  const escapeCSV = (value) => {
    const text = String(value ?? '')
    return `"${text.replace(/"/g, '""')}"`
  }

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) => row.map(escapeCSV).join(','))
    .join('\n')

  const blob = new Blob(
    ['\uFEFF' + csvContent],
    { type: 'text/csv;charset=utf-8;' }
  )

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `gamescope-${gameId}-page-${currentPage}.csv`

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  setTimeout(() => {URL.revokeObjectURL(url)}, 1000)
}

export default function RecentReviews() {
  const [reviews, setReviews] = useState([])
  const [selectedGameId, setSelectedGameId] = useState('game-001')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [selectedSentiment, setSelectedSentiment] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalReviews, setTotalReviews] = useState(0)
  
  const reviewsPerPage = 10

  useEffect(() => {
    let cancelled = false

    async function loadReviews() {
      try {
        setLoading(true)
        setError('')

        const response = await getRecentReviews(
            selectedGameId,
            reviewsPerPage,
            selectedSentiment === 'all' ? null : selectedSentiment,
            (currentPage - 1) * reviewsPerPage
        )

        if (!cancelled) {
          setReviews(response.reviews || [])
          setTotalReviews(response.total_matching_reviews || 0)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load recent reviews.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadReviews()

    return () => {
      cancelled = true
    }
  }, [selectedGameId, selectedSentiment, refreshTrigger, currentPage])

  return (
    <section className="dashboard-insight-panel recent-reviews-panel">
        <div className="dashboard-section-heading">
            <div>
                <h2>Recent Reviews</h2>
                <p>Latest submitted reviews and their predicted sentiment.</p>
            </div>

            {/* Game filter */}
            <select
                className="dashboard-game-select"
                value={selectedGameId}
                onChange={(event) => {
                    setSelectedGameId(event.target.value)
                    setCurrentPage(1)
                }}
            >
                {games.map((game) => (
                <option key={game.id} value={game.id}>
                    {game.title}
                </option>
                ))}
            </select>

            {/* Sentiment filter */}
            <select
                className="dashboard-game-select"
                value={selectedSentiment}
                onChange={(event) => {
                    setSelectedSentiment(event.target.value)
                    setCurrentPage(1)
                }}
            >
                <option value="all">All Sentiments</option>
                <option value="Positive">Positive</option>
                <option value="Negative">Negative</option>
            </select>

            {/* Refresh button */}
            <button
                className="recent-reviews-refresh"
                onClick={() => setRefreshTrigger((previous) => previous + 1)}
                disabled={loading}
                title="Refresh reviews"
                aria-label="Refresh reviews"
            >
                <RefreshCw size={15} />
                Refresh
            </button>
            <button
                className="recent-reviews-refresh"
                onClick={() =>
                    exportReviewsToCSV(reviews, selectedGameId, currentPage)
                }
                disabled={loading || reviews.length === 0}
                title="Export reviews to CSV"
                >
                <Download size={15} />
                Export CSV
            </button>
        </div>


      {loading ? (
        <div className="chart-empty">Loading recent reviews...</div>
        ) : error ? (
        <div className="chart-empty">{error}</div>
        ) : reviews.length === 0 ? (
        <div className="chart-empty">
            No reviews available for this selection.
        </div>
        ) : (
        <>
            <div className="recent-reviews-count">
                Showing {(currentPage - 1) * reviewsPerPage + 1}–
                {(currentPage - 1) * reviewsPerPage + reviews.length}
                {' '}of {totalReviews} reviews
            </div>

            <div className="recent-reviews-table-wrapper">
            <table className="recent-reviews-table">
                <thead>
                <tr>
                    <th>Review</th>
                    <th>Sentiment</th>
                    <th>Confidence</th>
                    <th>Date</th>
                </tr>
                </thead>

                <tbody>
                {reviews.map((review) => (
                    <tr key={review.review_id}>
                    <td className="recent-review-text">
                        {review.review_text}
                    </td>

                    <td>
                        <span
                        className={`sentiment-badge ${
                            review.sentiment?.toLowerCase()
                        }`}
                        >
                        {review.sentiment}
                        </span>
                    </td>

                    <td>{formatConfidence(review.confidence)}</td>

                    <td>{formatDate(review.created_at)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
            <div className="recent-reviews-pagination">
                <span>
                    Page {currentPage} of {Math.max(1, Math.ceil(totalReviews / reviewsPerPage))}
                </span>

                <div className="recent-reviews-pagination-buttons">
                    <button
                    className="recent-reviews-page-button"
                    onClick={() => setCurrentPage((previous) => previous - 1)}
                    disabled={currentPage === 1 || loading}
                    >
                    Previous
                    </button>

                    <button
                    className="recent-reviews-page-button"
                    onClick={() => setCurrentPage((previous) => previous + 1)}
                    disabled={
                        currentPage >= Math.ceil(totalReviews / reviewsPerPage) || loading
                    }
                    >
                    Next
                    </button>
                </div>
            </div>
        </>
        )}
    </section>
  )
}