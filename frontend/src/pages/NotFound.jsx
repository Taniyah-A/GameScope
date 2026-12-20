
import { Gamepad2, Home } from 'lucide-react'

function NotFound({ onHome }) {
  return (
    <div className="not-found-page">
      <div className="not-found-icon">
        <Gamepad2 size={42} />
      </div>

      <p className="section-eyebrow">404 ERROR</p>

      <h1>Page Not Found</h1>

      <p className="not-found-description">
        Looks like this page doesn't exist or may have been moved.
        Let's get you back to exploring GameScope.
      </p>

      <button
        type="button"
        className="primary-button"
        onClick={onHome}
      >
        <Home size={18} />
        Back to Home
      </button>
    </div>
  )
}

export default NotFound