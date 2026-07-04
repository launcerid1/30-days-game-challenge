function Platform({ position, size = [2, 0.4, 1.5], color = '#4caf50' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

export default Platform
