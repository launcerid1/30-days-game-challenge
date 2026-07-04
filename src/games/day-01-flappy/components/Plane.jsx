import { forwardRef } from 'react'

const Plane = forwardRef(function Plane(_, ref) {
  return (
    <group ref={ref} position={[-2, 0, 0]} rotation={[0, 0, 0.05]}>
      <mesh castShadow>
        <boxGeometry args={[1.4, 0.5, 0.5]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f97316" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.2, 0.15, 0.2]} castShadow>
        <boxGeometry args={[0.4, 0.25, 0.25]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -0.1, 0.1]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.6]} />
        <meshStandardMaterial color="#e5e7eb" emissive="#ffffff" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[-0.85, 0.1, 0]} castShadow>
        <boxGeometry args={[0.35, 0.4, 0.1]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
    </group>
  )
})

export default Plane
