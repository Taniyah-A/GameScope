import { useEffect, useState } from 'react'
import { MessageSquare, RefreshCw, Star, ThumbsDown, ThumbsUp } from 'lucide-react'
import { getGameReviews } from '../services/api'
import ReviewForm from './ReviewForm'

function CommunityReviews({ gameId }) {
  const [reviews, setReviews] = useState([])
  const [totalReviews, setTotalReviews] = useState(0)
  const [sentimentFilter, setSentimentFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function fetchReviews() {
      setLoading(true)
      setError('')

      try {
        const result = await getGameReviews(gameId, {
          sentiment: sentimentFilter || undefined,
          skip: 0,
          limit: 50,
        })

        if (!cancelled) {
          setReviews(result.reviews)
          setTotalReviews(result.total_matching_reviews)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load community reviews.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchReviews()

    return () => {
      cancelled = true
    }
  }, [gameId, sentimentFilter, refreshTrigger])

  function handleRefresh() {
    setRefreshTrigger((current) => current + 1)
  }

  function formatDate(dateString) {
    const date = new Date(dateString)

    if (Number.isNaN(date.getTime())) {
      return 'Date unavailable'
    }

    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date)
  }

  return (
    <section className="community-reviews">
      <div className="community-reviews-header">
        <div>
          <h3>Community Reviews</h3>
          <p>
            Explore what players think about this game.
          </p>
        </div>

        <span className="review-count">
          <MessageSquare size={15} />
          {totalReviews} {totalReviews === 1 ? 'Review' : 'Reviews'}
        </span>
      </div>

      <ReviewForm
        gameId={gameId}
        onReviewSubmitted={handleRefresh}
      />

      <div className="reviews-list-section">
        <div className="reviews-list-header">
          <h4>Player Feedback</h4>

          <button
            type="button"
            className="refresh-reviews"
            onClick={handleRefresh}
            disabled={loading}
            aria-label="Refresh reviews"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        <div className="review-filters">
          {[
            { label: 'All Reviews', value: '' },
            { label: 'Positive', value: 'Positive' },
            { label: 'Negative', value: 'Negative' },
          ].map((filter) => (
            <button
              key={filter.value || 'all'}
              type="button"
              className={
                sentimentFilter === filter.value ? 'active' : ''
              }
              onClick={() => setSentimentFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="reviews-status">
            Loading community reviews...
          </div>
        ) : error ? (
          <div className="reviews-status reviews-error">
            {error}
          </div>
        ) : reviews.length === 0 ? (
          <div className="reviews-empty">
            <MessageSquare size={28} />
            <h4>No reviews found</h4>
            <p>
              {sentimentFilter
                ? `There are no ${sentimentFilter.toLowerCase()} reviews yet.`
                : 'Be the first to share your thoughts about this game.'}
            </p>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => {
              const isPositive = review.sentiment === 'Positive'

              return (
                <article
                  className="review-card"
                  key={review.review_id}
                >
                  <div className="review-card-header">
                    <div className="review-sentiment">
                      {isPositive ? (
                        <ThumbsUp size={16} />
                      ) : (
                        <ThumbsDown size={16} />
                      )}

                      <span className={isPositive ? 'sentiment-positive' : 'sentiment-negative'}>
                        {review.sentiment}
                      </span>
                    </div>

                    <span className="review-date">
                      {formatDate(review.created_at)}
                    </span>
                  </div>

                  <p className="review-text">
                    {review.review_text}
                  </p>

                  <div className="review-confidence">
                    <Star size={14} />
                    Model confidence:{' '}
                    {(Number(review.confidence) * 100).toFixed(2)}%
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default CommunityReviews