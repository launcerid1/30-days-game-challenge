import { EffectComposer, Bloom } from '@react-three/postprocessing'

function PostFX() {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.6}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
      />
    </EffectComposer>
  )
}

export default PostFX
