import { Link } from 'react-router-dom'
import GameCard from './components/GameCard.jsx'
import games from './data/games.json'

function Home() {
  return (
    <div className="home">
      <header className="home__hero">
        <h1>30 Days Game Challenge</h1>
        <p>One game per day. Built with React + Three.js.</p>
      </header>
      <section className="home__grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </section>
    </div>
  )
}

export default Home
