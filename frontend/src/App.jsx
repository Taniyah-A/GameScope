import { lazy, Suspense, useEffect, useState } from 'react'
import {
  Gamepad2,
  Home,
  LayoutDashboard,
  Library,
  Search,
  Bell,
  ChevronRight,
  TrendingUp,
  Plus,
  Menu,
  X,
} from 'lucide-react'

import { games } from './data/games'
import GameCard from './components/GameCard'
import GameDetails from './pages/GameDetails'
import DashboardLogin from './components/DashboardLogin'
import NotFound from './pages/NotFound'
const Dashboard = lazy(() => import('./pages/Dashboard'))

import {
  checkDashboardSession,
  getGameReviewCount,
} from './services/api'

import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGame, setSelectedGame] = useState(null)

  const [currentPage, setCurrentPage] = useState('home')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [gameReviewCounts, setGameReviewCounts] = useState({})

  useEffect(() => {
    let cancelled = false

    async function verifySession() {
      try {
        await checkDashboardSession()

        if (!cancelled) {
          setIsAuthenticated(true)
        }
      } catch {
        if (!cancelled) {
          setIsAuthenticated(false)
        }
      } finally {
        if (!cancelled) {
          setCheckingSession(false)
        }
      }
    }

    verifySession()

    return () => {
      cancelled = true
    }
  }, [])
  
  useEffect(() => {
    let cancelled = false

    async function loadReviewCounts() {
      const results = await Promise.all(
        games.map(async (game) => {
          try {
            const count = await getGameReviewCount(game.id)
            return [game.id, count]
          } catch {
            return [game.id, null]
          }
        })
      )

      if (!cancelled) {
        setGameReviewCounts(Object.fromEntries(results))
      }
    }

    loadReviewCounts()

    return () => {
      cancelled = true
    }
  }, [])

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  function handleLoginSuccess() {
    setIsAuthenticated(true)
    setCurrentPage('dashboard')
  }

  function handleDashboardClick() {
    setSelectedGame(null)
    setMobileMenuOpen(false)

    if (isAuthenticated) {
      setCurrentPage('dashboard')
    } else {
      setCurrentPage('login')
    }
  }

  function handleHomeClick() {
    setCurrentPage('home')
    setSelectedGame(null)
    setMobileMenuOpen(false)
  }

  return (
    <div className="app-layout">
      <header className="topbar">
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <button
          type="button"
          className="brand"
          onClick={handleHomeClick}
        >
          <div className="brand-icon">
            <Gamepad2 size={23} />
          </div>
          <span>Game<span className="brand-highlight">Scope</span></span>
        </button>

        <div className="topbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <span className="search-shortcut">⌘ K</span>
        </div>

        <div className="topbar-actions">
          <button className="icon-button" aria-label="Notifications">
            <Bell size={19} />
          </button>
          <div className="avatar">GS</div>
        </div>
      </header>

      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <button
            type="button"
            className={`sidebar-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={handleHomeClick}
          >
            <Home size={19} />
            <span>Home</span>
          </button>

          <a
            href="#featured-games"
            className="sidebar-link"
            onClick={handleHomeClick}
          >
            <Library size={19} />
            <span>Game Library</span>
          </a>

          <a
            href="#how-it-works"
            className="sidebar-link"
            onClick={handleHomeClick}
          >
            <LayoutDashboard size={19} />
            <span>About the Project</span>
          </a>

          <button
            type="button"
            className={`sidebar-link ${currentPage === 'login' || currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={handleDashboardClick}
          >
            <TrendingUp size={19} />
            <span>Analytics Dashboard</span>
          </button>
        </div>

        <div className="sidebar-section sidebar-bottom">
          <p className="sidebar-label">PROJECT</p>
          <div className="project-status">
            <span className="status-dot" />
            <span>Sentiment Analysis API</span>
          </div>
          <p className="sidebar-version">Powered by Logistic Regression</p>
        </div>
      </aside>

      <main className="main-content">
        {!['/', '/index.html'].includes(window.location.pathname) ? (
          <NotFound
            onHome={() => {
              window.history.pushState({}, '', '/')
              handleHomeClick()
            }}
          />
        ) : checkingSession ? (
          <div className="reviews-status">
            Checking dashboard session...
          </div>
        ) : currentPage === 'login' ? (
          <DashboardLogin
            onLoginSuccess={handleLoginSuccess}
            onBack={handleHomeClick}
          />
        ) : currentPage === 'dashboard' ? (
              isAuthenticated ? (
                <Suspense
                  fallback={
                    <div className="reviews-status">
                      Loading analytics dashboard...
                    </div>
                  }
                >
                  <Dashboard
                    onLogout={() => {
                      setIsAuthenticated(false)
                      setCurrentPage('home')
                    }}
                  />
                </Suspense>
              ) : (
                <DashboardLogin
                  onLoginSuccess={handleLoginSuccess}
                  onBack={handleHomeClick}
                />
              )
        ) : selectedGame ? (
          <GameDetails
            game={selectedGame}
            onBack={() => setSelectedGame(null)}
          />
        ) : (
          <>
            <section className="welcome-section">
              <div className="welcome-content">
                <span className="eyebrow">
                  <TrendingUp size={15} />
                  GAME REVIEW ANALYTICS
                </span>

                <h1>
                  Discover games.
                  <br />
                  <span>Understand the community.</span>
                </h1>

                <p>
                  Explore games, share your experiences, and discover what players
                  really think through machine learning-powered sentiment analysis.
                </p>

                <div className="welcome-actions">
                  <a href="#featured-games" className="primary-button">
                    Explore Games
                    <ChevronRight size={18} />
                  </a>

                  <a href="#how-it-works" className="secondary-button">
                    Learn More
                  </a>
                </div>
              </div>

              <div className="welcome-decoration">
                <div className="decoration-circle">
                  <Gamepad2 size={100} strokeWidth={1.1} />
                </div>
                <div className="decoration-tag">
                  <span className="status-dot" />
                  Sentiment-powered insights
                </div>
              </div>
            </section>

            <section className="featured-section" id="featured-games">
              <div className="section-heading">
                <div>
                  <p className="section-eyebrow">EXPLORE</p>
                  <h2>Featured Games</h2>
                  <p className="section-description">
                    Find a game and see what the community has to say.
                  </p>
                </div>

                <span className="game-count">
                  {filteredGames.length} games
                </span>
              </div>

              <div className="game-grid">
                {filteredGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={{
                      ...game,
                      reviews: gameReviewCounts[game.id] ?? '...',
                    }}
                    onClick={() => setSelectedGame(game)}
                  />
                ))}

                {filteredGames.length === 0 && (
                  <div className="empty-search">
                    <Search size={25} />
                    <h3>No games found</h3>
                    <p>Try searching for another game.</p>
                  </div>
                )}
              </div>
            </section>

            <section className="how-section" id="how-it-works">
              <div>
                <p className="section-eyebrow">HOW IT WORKS</p>
                <h2>Reviews meet machine learning.</h2>
                <p>
                  GameScope uses a trained Logistic Regression model and TF-IDF
                  text features to classify submitted game reviews as positive or
                  negative.
                </p>
              </div>

              <div className="how-icon">
                <Plus size={30} />
              </div>
            </section>

            <footer className="footer">
              <span>GameScope © 2026</span>
              <span>Built with React, FastAPI & Machine Learning</span>
            </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App