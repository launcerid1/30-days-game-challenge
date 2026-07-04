import PostFX from '../../shared/PostFX.jsx'
import Player from './components/Player.jsx'
import Platform from './components/Platform.jsx'
import Coin from './components/Coin.jsx'
import Goomba from './components/Goomba.jsx'

const platforms = [
  { x: -5, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: -3.5, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: -2, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: -0.5, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: 1, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: 2.5, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: 4, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: 5.5, y: -3, size: [1.5, 1, 1.5], color: '#4caf50' },
  { x: 2, y: -1, size: [2, 0.4, 1.5], color: '#795548' },
  { x: -2, y: 0, size: [1.5, 0.4, 1.5], color: '#795548' },
  { x: 4, y: -0.5, size: [1.5, 0.4, 1.5], color: '#795548' },
]

function Scene({ player, coins, goomba }) {
  return (
    <>
      <color attach="background" args={['#87CEEB']} />
      <orthographicCamera makeDefault position={[0, 0, 10]} zoom={40} near={0.1} far={100} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1} />

      <PostFX />

      {/* Clouds */}
      <mesh position={[-4, 3, -3]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.9} transparent />
      </mesh>
      <mesh position={[-2.5, 3.2, -3]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.9} transparent />
      </mesh>
      <mesh position={[4, 3.5, -3]}>
        <sphereGeometry args={[0.9, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.9} transparent />
      </mesh>

      {/* Platforms */}
      {platforms.map((p, i) => (
        <Platform key={i} position={[p.x, p.y, 0]} size={p.size} color={p.color} />
      ))}

      {/* Player */}
      <Player x={player.x} y={player.y} />

      {/* Goomba enemy */}
      {goomba.alive && <Goomba x={goomba.x} y={goomba.y} />}

      {/* Coins */}
      {coins.filter((c) => !c.collected).map((c, i) => (
        <Coin key={i} position={[c.x, c.y, 0]} />
      ))}
    </>
  )
}

export default Scene
