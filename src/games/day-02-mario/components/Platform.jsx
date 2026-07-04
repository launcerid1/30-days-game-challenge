import { RigidBody } from '@react-three/rapier'

function Platform({ position, size = [2, 0.4, 1.5], color = '#4caf50' }) {
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} />
      </mesh>
    </RigidBody>
  )
}

export default Platform
