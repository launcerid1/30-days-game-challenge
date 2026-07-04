import { useEffect, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { useGameState } from '../../shared/useGameState.js'
import Scene from './Scene.jsx'
import { useFlappyGame } from './hooks/useFlappyGame.js'

function Day01Flappy() {
  const { score, gameOver, isPlaying } = useGameState()
  const { planePos, pipes, jump, restart } = useFlappyGame()

  const handleInput = useCallback(
    (e) => {
      if (e.code === 'Space' || e.type === 'click' || e.type === 'touchstart') {
        e.preventDefault()
        if (gameOver) restart()
        else jump()
      }
    },
    [gameOver, jump, restart],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleInput)
    return () => window.removeEventListener('keydown', handleInput)
  }, [handleInput])

  return (
    <div className="game-screen" onClick={handleInput} onTouchStart={handleInput}>
      <div className="game-screen__ui">
        <div className="game-screen__score">Score: {score}</div>
        {!isPlaying && !gameOver && (
          <div className="game-screen__overlay">
            <h2>Flappy Plane 3D</h2>
            <p>Klik / Spasi untuk terbang</p>
          </div>
        )}
        {gameOver && (
          <div className="game-screen__overlay">
            <h2>Game Over</h2>
            <p>Score: {score}</p>
            <button onClick={(e) => { e.stopPropagation(); restart() }}>Terbang Lagi</button>
          </div>
        )}
      </div>
      <div className="game-screen__canvas-wrapper">
        <Canvas>
          <Scene planePos={planePos} pipes={pipes} />
        </Canvas>
      </div>
    </div>
  )
}

export default Day01Flappy
