import { useState } from 'react'
import { LockKeyhole, ArrowLeft, LoaderCircle } from 'lucide-react'
import { loginDashboard } from '../services/api'

function DashboardLogin({ onLoginSuccess, onBack }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!password.trim()) {
      setError('Please enter your dashboard password.')
      return
    }

    setLoading(true)
    setError('')

    try {
      await loginDashboard(password)
      setPassword('')
      onLoginSuccess()
    } catch (err) {
      setError(
        err.message || 'Unable to log in. Please check your password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="dashboard-login-page">
      <div className="dashboard-login-card">
        <button
          type="button"
          className="dashboard-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          Back to GameScope
        </button>

        <div className="dashboard-login-icon">
          <LockKeyhole size={28} />
        </div>

        <h1>Private Dashboard</h1>

        <p className="dashboard-login-description">
          Sign in to access GameScope analytics and review insights.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="dashboard-password">
            Dashboard Password
          </label>

          <input
            id="dashboard-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            disabled={loading}
          />

          {error && (
            <p className="dashboard-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="dashboard-login-submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle size={17} className="loading-spinner" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="dashboard-login-footer">
          Authorized access only.
        </p>
      </div>
    </main>
  )
}

export default DashboardLogin