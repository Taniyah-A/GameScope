const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
).replace(/\/$/, '')

/**
 * Shared function for communicating with FastAPI.
 */
async function apiRequest(endpoint, options = {}) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
  } catch {
    throw new Error(
      'Unable to connect to GameScope. Please check your connection and try again.'
    )
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      data?.detail || `Something went wrong (${response.status}). Please try again.`

    throw new Error(message)
  }

  return data
}

/**
 * Check whether the backend is running.
 */
export function checkApiHealth() {
  return apiRequest('/health')
}

/**
 * Submit a game review for sentiment analysis.
 */
export function submitReview(gameId, review) {
  return apiRequest('/predict', {
    method: 'POST',
    body: JSON.stringify({
      game_id: gameId,
      review,
    }),
  })
}

/**
 * Retrieve community reviews for a game.
 */
export function getGameReviews(gameId, options = {}) {
  const params = new URLSearchParams()

  if (options.sentiment) {
    params.set('sentiment', options.sentiment)
  }

  params.set('skip', options.skip ?? 0)
  params.set('limit', options.limit ?? 50)

  return apiRequest(
    `/games/${encodeURIComponent(gameId)}/reviews?${params.toString()}`
  )
}

// --------------------------------------------------
// DASHBOARD AUTHENTICATION
// --------------------------------------------------

export function loginDashboard(password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  })
}

export function checkDashboardSession() {
  return apiRequest('/auth/session')
}

export function logoutDashboard() {
  return apiRequest('/auth/logout', {
    method: 'POST',
  })
}

// --------------------------------------------------
// DASHBOARD ANALYTICS
// --------------------------------------------------

export function getDashboardOverview() {
  return apiRequest('/dashboard/overview')
}

export function getAllGameAnalytics() {
  return apiRequest('/analytics')
}

export function getGameAnalytics(gameId) {
  return apiRequest(`/games/${gameId}/analytics`)
}

export function getGameTrends(gameId) {
  return apiRequest(`/games/${gameId}/trends`)
}

export async function getRecentReviews(
  gameId,
  limit = 10,
  sentiment = null,
  skip = 0
) {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  })

  if (sentiment) {
    params.append('sentiment', sentiment)
  }

  return await apiRequest(
    `/games/${gameId}/reviews?${params.toString()}`
  )
}

/**
 * Retrieve the total number of reviews for a game.
 */
export async function getGameReviewCount(gameId) {
  const data = await getGameReviews(gameId, {
    skip: 0,
    limit: 1,
  })

  return data.total_matching_reviews
}