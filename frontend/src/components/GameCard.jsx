
import {
  Star,
  MessageSquare,
  Users,
  CalendarDays,
  ChevronRight,
} from 'lucide-react'

function GameCard({ game, onClick }) {
  return (
    <article className="game-card">
      <div className="game-image">
        <img src={game.image} alt={game.title} />

        <span className="game-platform">{game.platform}</span>
      </div>

      <div className="game-info">
        <div className="game-title-row">
          <h3>{game.title}</h3>

          <span className="game-rating">
            <Star size={14} />
            --
          </span>
        </div>

        <p className="game-genre">{game.genre}</p>

        <p className="game-description">{game.description}</p>

        <div className="game-metadata">
          <span>
            <CalendarDays size={13} />
            {game.releaseDate}
          </span>

          <span>
            <Users size={13} />
            {game.teamSize ? `${game.teamSize} members` : 'Team project'}
          </span>
        </div>

        <div className="game-card-footer">
          <span>
            <MessageSquare size={15} />
            {game.reviews} reviews
          </span>

          <button
            className="game-details-button"
            onClick={onClick}
            aria-label={`View ${game.title} details`}
          >
            Explore <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default GameCard