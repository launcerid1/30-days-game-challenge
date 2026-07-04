import { RigidBody } from '@react-three/rapier'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Goomba({ position }) {
  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 2) * 1.5
    }
  })

  return (
    <RigidBody type="fixed" ref={ref} position={position} colliders="cuboid">
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
    </RigidBody>
  )
}

export default Goomba
