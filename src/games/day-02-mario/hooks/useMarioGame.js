import { useEffect, useRef, useCallback, useState } from 'react'
import { useGameState } from '../../../shared/useGameState.js'

const SPEED = 3
const JUMP_FORCE = 6
const LEVEL_MIN_X = -5
const LEVEL_MAX_X = 6

const initialCoins = [
  { x: -2, y: 0.5, collected: false },
  { x: 2, y: -0.5, collected: false },
  { x: 4.5, y: -2, collected: false },
]

export function useMarioGame() {
  const { startGame, endGame, resetGame, addScore, loseLife } = useGameState()
  const playerRef = useRef(null)
  const [keys, setKeys] = useState({})
  const [coins, setCoins] = useState(initialCoins)
  const [isRunning, setIsRunning] = useState(false)
  const groundedRef = useRef(false)

  const start = useCallback(() => {
    startGame()
    setIsRunning(true)
  }, [startGame])

  const restart = useCallback(() => {
    resetGame()
    setCoins(initialCoins)
    setIsRunning(false)
    if (playerRef.current) {
      playerRef.current.setTranslation({ x: -3, y: -1.5, z: 0 }, true)
      playerRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true)
    }
  }, [resetGame])

  const jump = useCallback(() => {
    if (!isRunning) {
      start()
      return
    }
    if (playerRef.current && groundedRef.current) {
      playerRef.current.applyImpulse({ x: 0, y: JUMP_FORCE, z: 0 }, true)
      groundedRef.current = false
    }
  }, [isRunning, start])

  useEffect(() => {
    const down = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'Space', 'KeyA', 'KeyD', 'KeyW'].includes(e.code)) {
        e.preventDefault()
      }
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') jump()
      setKeys((prev) => ({ ...prev, [e.code]: true }))
    }
    const up = (e) => setKeys((prev) => ({ ...prev, [e.code]: false }))
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [jump])

  useEffect(() => {
    if (!isRunning) return
    let raf
    const loop = () => {
      const body = playerRef.current
      if (!body) return

      const vel = body.linvel()
      let vx = 0
      if (keys['ArrowLeft'] || keys['KeyA']) vx = -SPEED
      if (keys['ArrowRight'] || keys['KeyD']) vx = SPEED

      body.setLinvel({ x: vx, y: vel.y, z: 0 }, true)

      const pos = body.translation()
      if (pos.y < -5) {
        loseLife()
        body.setTranslation({ x: -3, y: -1.5, z: 0 }, true)
        body.setLinvel({ x: 0, y: 0, z: 0 }, true)
      }
      if (pos.x < LEVEL_MIN_X) body.setTranslation({ x: LEVEL_MIN_X, y: pos.y, z: 0 }, true)
      if (pos.x > LEVEL_MAX_X) body.setTranslation({ x: LEVEL_MAX_X, y: pos.y, z: 0 }, true)

      // Check coin collection
      setCoins((prev) => {
        let changed = false
        const next = prev.map((c) => {
          if (c.collected) return c
          const dx = pos.x - c.x
          const dy = pos.y - c.y
          if (Math.sqrt(dx * dx + dy * dy) < 0.6) {
            changed = true
            addScore(10)
            return { ...c, collected: true }
          }
          return c
        })
        return changed ? next : prev
      })

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [isRunning, keys, addScore, loseLife])

  return {
    playerRef,
    coins,
    jump,
    restart,
    setGrounded: (v) => { groundedRef.current = v },
  }
}
