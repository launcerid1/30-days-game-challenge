import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import PhysicsWorld from '../../shared/PhysicsWorld.jsx'
import PostFX from '../../shared/PostFX.jsx'
import Plane from './components/Plane.jsx'
import Pipe from './components/Pipe.jsx'

const GAP = 2.8
const GROUND_Y = -3.5

function Scene({ planePos, pipes }) {
  const planeRef = useRef()

  useFrame(() => {
    if (planeRef.current) {
      planeRef.current.position.y = planePos.y
      planeRef.current.rotation.z = Math.min(Math.PI / 6, Math.max(-Math.PI / 8, planePos.vy * 0.08))
    }
  })

  return (
    <PhysicsWorld gravity={[0, -9.8, 0]}>
      <color attach="background" args={['#0ea5e9']} />
      <orthographicCamera makeDefault position={[0, 0, 10]} zoom={45} near={0.1} far={100} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 5]} intensity={1} />

      <PostFX />

      {/* Clouds */}
      <mesh position={[-2, 2, -2]}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      <mesh position={[-1.2, 2.1, -2]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      <mesh position={[3, 2.5, -2]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>

      {/* Plane */}
      <Plane ref={planeRef} />

      {/* Pipes */}
      {pipes.map((p, i) => (
        <group key={i}>
          <Pipe position={[p.x, p.gapY + GAP / 2 + 2.5, 0]} height={5} />
          <Pipe position={[p.x, p.gapY - GAP / 2 - 2.5, 0]} height={5} />
        </group>
      ))}

      {/* Ground */}
      <mesh position={[0, GROUND_Y, 0]}>
        <boxGeometry args={[14, 1, 2]} />
        <meshStandardMaterial color="#15803d" emissive="#14532d" emissiveIntensity={0.2} />
      </mesh>
    </PhysicsWorld>
  )
}

export default Scene
