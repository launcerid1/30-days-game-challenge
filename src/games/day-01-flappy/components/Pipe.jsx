import { RigidBody } from '@react-three/rapier'

function Pipe({ position, height }) {
  return (
    <RigidBody type="fixed" position={position} colliders="cuboid">
      <mesh castShadow>
        <boxGeometry args={[0.8, height, 0.8]} />
        <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.15} />
      </mesh>
      {/* Pipe cap */}
      <mesh position={[0, height / 2 * Math.sign(height) + 0.05 * Math.sign(height), 0]} castShadow>
        <boxGeometry args={[0.95, 0.15, 0.95]} />
        <meshStandardMaterial color="#15803d" />
      </mesh>
    </RigidBody>
  )
}

export default Pipe
