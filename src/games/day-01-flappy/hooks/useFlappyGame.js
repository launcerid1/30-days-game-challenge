import { useRef, useState, useCallback, useEffect } from 'react'
import { useGameState } from '../../../shared/useGameState.js'

const JUMP_IMPULSE = 4.5
const GRAVITY = -9.8
const PIPE_SPEED = 2.5
const PIPE_SPAWN_X = 7
const GAP = 2.8
const GROUND_Y = -3.3
const CEILING_Y = 4.5

const initialPipes = [
  { x: 3, gapY: 0 },
  { x: 7, gapY: -0.5 },
  { x: 11, gapY: 0.8 },
]

export function useFlappyGame() {
  const { startGame, endGame, resetGame, addScore } = useGameState()
  const [planePos, setPlanePos] = useState({ x: -2, y: 0, vy: 0 })
  const [pipes, setPipes] = useState(initialPipes)
  const [isRunning, setIsRunning] = useState(false)
  const lastTimeRef = useRef(0)

  const jump = useCallback(() => {
    if (!isRunning) {
      startGame()
      setIsRunning(true)
      setPlanePos({ x: -2, y: 0, vy: JUMP_IMPULSE })
      return
    }
    setPlanePos((prev) => ({ ...prev, vy: JUMP_IMPULSE }))
  }, [isRunning, startGame])

  const restart = useCallback(() => {
    resetGame()
    setPlanePos({ x: -2, y: 0, vy: 0 })
    setPipes(initialPipes)
    setIsRunning(false)
  }, [resetGame])

  useEffect(() => {
    let raf
    const loop = (time) => {
      if (!lastTimeRef.current) lastTimeRef.current = time
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = time

      if (isRunning) {
        setPlanePos((prev) => {
          const vy = prev.vy + GRAVITY * dt
          const y = prev.y + vy * dt

          // Ground / ceiling collision
          if (y <= GROUND_Y + 0.25 || y >= CEILING_Y) {
            endGame()
            setIsRunning(false)
            return { ...prev, y }
          }

          return { ...prev, y, vy }
        })

        setPipes((prev) => {
          const moved = prev.map((p) => ({ ...p, x: p.x - PIPE_SPEED * dt }))
          const filtered = moved.filter((p) => p.x > -6)

          // Add score when pipe passes plane
          moved.forEach((p) => {
            if (p.x < -2 && p.x > -2 - PIPE_SPEED * dt) {
              addScore()
            }
          })

          // Spawn new pipe
          if (filtered.length < 3) {
            const lastX = filtered[filtered.length - 1]?.x ?? -6
            filtered.push({
              x: lastX + 4,
              gapY: (Math.random() - 0.5) * 2,
            })
          }

          return filtered
        })
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lastTimeRef.current = 0
    }
  }, [isRunning, endGame, addScore])

  // Simple AABB collision with pipes
  const isColliding = (() => {
    const planeBox = { x: -2.5, y: planePos.y - 0.25, width: 1.4, height: 0.5 }
    for (const p of pipes) {
      const topPipe = { x: p.x - 0.4, y: p.gapY + GAP / 2, width: 0.8, height: 5 }
      const bottomPipe = { x: p.x - 0.4, y: p.gapY - GAP / 2 - 5, width: 0.8, height: 5 }
      if (rectIntersect(planeBox, topPipe) || rectIntersect(planeBox, bottomPipe)) {
        return true
      }
    }
    return false
  })()

  useEffect(() => {
    if (isColliding && isRunning) {
      endGame()
      setIsRunning(false)
    }
  }, [isColliding, isRunning, endGame])

  return {
    planePos,
    pipes,
    jump,
    restart,
  }
}

function rectIntersect(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y
}
