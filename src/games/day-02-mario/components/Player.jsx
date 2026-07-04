import { forwardRef } from 'react'
import { RigidBody } from '@react-three/rapier'

const Player = forwardRef(function Player(_, ref) {
  return (
    <RigidBody ref={ref} type="dynamic" position={[-3, -1.5, 0]} colliders="capsule" lockRotations>
      <group>
        <mesh castShadow>
          <capsuleGeometry args={[0.35, 0.6, 4, 8]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.45, 0.1, 16]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      </group>
    </RigidBody>
  )
})

export default Player
