import { Physics } from '@react-three/rapier'

function PhysicsWorld({ children, gravity = [0, -9.8, 0] }) {
  return (
    <Physics gravity={gravity}>
      {children}
    </Physics>
  )
}

export default PhysicsWorld
