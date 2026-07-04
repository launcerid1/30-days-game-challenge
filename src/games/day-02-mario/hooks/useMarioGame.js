import { useEffect, useRef, useCallback, useState } from 'react'
import { useGameState } from '../../../shared/useGameState.js'

const GRAVITY = -18
const JUMP_FORCE = 8
const SPEED = 4
const LEVEL_MIN_X = -4.5
const LEVEL_MAX_X = 5.5

const initialState = {
  x: -3,
  y: -1,
  vx: 0,
  vy: 0,
  grounded: false,
}

const initialCoins = [
  { x: -2, y: 0.5, collected: false },
  { x: 2, y: -0.5, collected: false },
  { x: 4.5, y: -2, collected: false },
]

const platforms = [
  { x: -5, y: -3, width: 1.5, height: 1 },
  { x: -3.5, y: -3, width: 1.5, height: 1 },
  { x: -2, y: -3, width: 1.5, height: 1 },
  { x: -0.5, y: -3, width: 1.5, height: 1 },
  { x: 1, y: -3, width: 1.5, height: 1 },
  { x: 2.5, y: -3, width: 1.5, height: 1 },
  { x: 4, y: -3, width: 1.5, height: 1 },
  { x: 5.5, y: -3, width: 1.5, height: 1 },
  { x: 2, y: -1, width: 2, height: 0.4 },
  { x: -2, y: 0, width: 1.5, height: 0.4 },
  { x: 4, y: -0.5, width: 1.5, height: 0.4 },
]

export function useMarioGame() {
  const { startGame, resetGame } = useGameState()
  const [player, setPlayer] = useState(initialState)
  const [coins, setCoins] = useState(initialCoins)
  const [goomba, setGoomba] = useState({ x: 2.5, y: -2.4, alive: true, dir: 1 })
  const [keys, setKeys] = useState({})
  const [isRunning, setIsRunning] = useState(false)
  const lastTimeRef = useRef(0)
  const playerRef = useRef(player)
  const goombaRef = useRef(goomba)

  playerRef.current = player
  goombaRef.current = goomba

  const start = useCallback(() => {
    startGame()
    setIsRunning(true)
  }, [startGame])

  const restart = useCallback(() => {
    resetGame()
    setPlayer(initialState)
    setCoins(initialCoins)
    setGoomba({ x: 2.5, y: -2.4, alive: true, dir: 1 })
    setIsRunning(false)
  }, [resetGame])

  const jump = useCallback(() => {
    if (!isRunning) {
      start()
      setPlayer((p) => ({ ...p, vy: JUMP_FORCE }))
      return
    }
    setPlayer((p) => (p.grounded ? { ...p, vy: JUMP_FORCE, grounded: false } : p))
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
    let raf
    const loop = (time) => {
      if (!lastTimeRef.current) lastTimeRef.current = time
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = time

      if (isRunning) {
        setPlayer((prev) => {
          let vx = 0
          if (keys['ArrowLeft'] || keys['KeyA']) vx = -SPEED
          if (keys['ArrowRight'] || keys['KeyD']) vx = SPEED

          let vy = prev.vy + GRAVITY * dt
          let x = prev.x + vx * dt
          let y = prev.y + vy * dt

          if (x < LEVEL_MIN_X) x = LEVEL_MIN_X
          if (x > LEVEL_MAX_X) x = LEVEL_MAX_X

          // Platform collision (simple AABB landing)
          let grounded = false
          for (const p of platforms) {
            const halfW = p.width / 2
            const halfH = p.height / 2
            if (
              x + 0.3 > p.x - halfW &&
              x - 0.3 < p.x + halfW &&
              y - 0.4 <= p.y + halfH &&
              y - 0.4 >= p.y + halfH - 0.3 &&
              vy <= 0
            ) {
              y = p.y + halfH + 0.4
              vy = 0
              grounded = true
            }
          }

          // Floor limit / death
          if (y < -4.5) {
            useGameState.getState().loseLife()
            return { ...initialState, x: prev.x > 0 ? 0 : prev.x }
          }

          return { ...prev, x, y, vx, vy, grounded }
        })

        // Goomba patrol
        setGoomba((g) => {
          let nx = g.x + g.dir * 1.5 * dt
          let dir = g.dir
          if (nx > 4.5 || nx < 1.5) dir *= -1
          return { ...g, x: nx, dir }
        })

        // Coin collection
        setCoins((prev) => {
          const p = playerRef.current
          let changed = false
          const next = prev.map((c) => {
            if (c.collected) return c
            const dx = p.x - c.x
            const dy = p.y - c.y
            if (Math.sqrt(dx * dx + dy * dy) < 0.6) {
              changed = true
              useGameState.getState().addScore(10)
              return { ...c, collected: true }
            }
            return c
          })
          return changed ? next : prev
        })

        // Goomba collision
        const p = playerRef.current
        const g = goombaRef.current
        if (g.alive && Math.sqrt((p.x - g.x) ** 2 + (p.y - g.y) ** 2) < 0.6) {
          if (p.vy < 0 && p.y > g.y) {
            setGoomba((go) => ({ ...go, alive: false }))
            useGameState.getState().addScore(50)
            setPlayer((pp) => ({ ...pp, vy: JUMP_FORCE * 0.6 }))
          } else {
            useGameState.getState().loseLife()
            setPlayer((pp) => ({ ...initialState, x: pp.x > 0 ? 0 : pp.x }))
          }
        }
      }

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lastTimeRef.current = 0
    }
  }, [isRunning, keys])

  return { player, coins, goomba, jump, restart }
}
