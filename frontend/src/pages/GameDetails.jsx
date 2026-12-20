import {
  ArrowLeft,
  CalendarDays,
  Users,
  Gamepad2,
  Code2,
  Puzzle,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react'

import CommunityReviews from '../components/CommunityReviews'

function GameDetails({ game, onBack }) {
  if (!game) {
    return null
  }

  return (
    <main className="game-details-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to Games
      </button>

      <section className="details-hero">
        <div className="details-image">
          <img src={game.image} alt={game.title} />
        </div>

        <div className="details-intro">
          <span className="details-genre">{game.genre}</span>

          <h1>{game.title}</h1>

          <p>{game.overview}</p>

          <div className="details-metadata">
            <span>
              <Gamepad2 size={16} />
              {game.platform}
            </span>

            <span>
              <CalendarDays size={16} />
              {game.releaseDate}
            </span>

            <span>
              <Users size={16} />
              {game.teamSize
                ? `${game.teamSize}-person team`
                : 'Group project'}
            </span>
          </div>

          <div className="details-review-placeholder">
            <MessageSquare size={16} />
            {game.reviews} community reviews
          </div>
        </div>
      </section>

      <div className="details-content-grid">
        <section className="details-panel">
          <div className="details-panel-heading">
            <Code2 size={19} />
            <h2>My Contributions</h2>
          </div>

          <p className="details-panel-description">
            The development work I contributed to this project.
          </p>

          <div className="contribution-list">
            {game.contributions.map((contribution, index) => (
              <div className="contribution-item" key={index}>
                <CheckCircle2 size={17} />
                <p>{contribution}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="details-panel">
          <div className="details-panel-heading">
            <Puzzle size={19} />
            <h2>Gameplay Mechanics</h2>
          </div>

          <p className="details-panel-description">
            Features and systems implemented in the game.
          </p>

          <div className="mechanics-list">
            {game.mechanics.map((mechanic, index) => (
              <span className="mechanic-tag" key={index}>
                {mechanic}
              </span>
            ))}
          </div>
        </section>
      </div>

        <section className="community-reviews">
            <CommunityReviews gameId={game.id} />
        </section>
    </main>
  )
}

export default GameDetails