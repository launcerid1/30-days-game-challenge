function Player({ x, y }) {
  return (
    <group position={[x, y, 0]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.35, 0.6, 4, 8]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.1, 16]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  )
}

export default Player
