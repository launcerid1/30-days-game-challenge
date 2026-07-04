import PhysicsWorld from '../../shared/PhysicsWorld.jsx'
import PostFX from '../../shared/PostFX.jsx'
import Player from './components/Player.jsx'
import Platform from './components/Platform.jsx'
import Coin from './components/Coin.jsx'
import Goomba from './components/Goomba.jsx'

function Scene({ playerRef, coins }) {
  return (
    <PhysicsWorld gravity={[0, -15, 0]}>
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

      {/* Ground blocks */}
      {[-5, -3.5, -2, -0.5, 1, 2.5, 4, 5.5].map((x) => (
        <Platform key={x} position={[x, -3, 0]} size={[1.5, 1, 1.5]} color="#4caf50" />
      ))}

      {/* Floating platforms */}
      <Platform position={[2, -1, 0]} size={[2, 0.4, 1.5]} color="#795548" />
      <Platform position={[-2, 0, 0]} size={[1.5, 0.4, 1.5]} color="#795548" />
      <Platform position={[4, -0.5, 0]} size={[1.5, 0.4, 1.5]} color="#795548" />

      {/* Player */}
      <Player ref={playerRef} />

      {/* Goomba enemy */}
      <Goomba position={[2.5, -2.4, 0]} />

      {/* Coins */}
      {coins.filter((c) => !c.collected).map((c, i) => (
        <Coin key={i} position={[c.x, c.y, 0]} />
      ))}
    </PhysicsWorld>
  )
}

export default Scene
