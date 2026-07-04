function Goomba({ x, y }) {
  return (
    <mesh position={[x, y, 0]} castShadow>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial color="#8d6e63" />
    </mesh>
  )
}

export default Goomba
