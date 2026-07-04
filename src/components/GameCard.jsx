import { Link } from 'react-router-dom'

function GameCard({ game }) {
  return (
    <article className="game-card">
      <div className="game-card__thumb">
        <img src={game.thumbnail} alt={game.title} />
      </div>
      <div className="game-card__content">
        <span className="game-card__date">{game.date}</span>
        <h3 className="game-card__title">{game.title}</h3>
        <p className="game-card__desc">{game.description}</p>
        <Link to={game.route} className="game-card__btn">
          Main
        </Link>
      </div>
    </article>
  )
}

export default GameCard
