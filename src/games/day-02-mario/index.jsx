import { useEffect, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { useGameState } from '../../shared/useGameState.js'
import Scene from './Scene.jsx'
import { useMarioGame } from './hooks/useMarioGame.js'

function Day02Mario() {
  const { score, lives, gameOver, isPlaying } = useGameState()
  const { player, coins, goomba, jump, restart } = useMarioGame()

  const handleClick = useCallback(() => {
    if (gameOver) restart()
    else jump()
  }, [gameOver, jump, restart])

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault()
        if (gameOver) restart()
        else jump()
      }
      if (e.code === 'KeyR' && gameOver) restart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gameOver, jump, restart])

  return (
    <div className="game-screen" onClick={handleClick} onTouchStart={handleClick}>
      <div className="game-screen__ui">
        <div className="game-screen__score">Score: {score}</div>
        <div className="game-screen__lives">Lives: {lives}</div>
        {!isPlaying && !gameOver && (
          <div className="game-screen__overlay">
            <h2>Mario-Lite 3D</h2>
            <p>A/D atau ←/→ jalan, Spasi/W lompat</p>
          </div>
        )}
        {gameOver && (
          <div className="game-screen__overlay">
            <h2>Game Over</h2>
            <p>Score: {score}</p>
            <button onClick={(e) => { e.stopPropagation(); restart() }}>Main Lagi</button>
          </div>
        )}
      </div>
      <div className="game-screen__canvas-wrapper">
        <Canvas>
          <Scene player={player} coins={coins} goomba={goomba} />
        </Canvas>
      </div>
    </div>
  )
}

export default Day02Mario
