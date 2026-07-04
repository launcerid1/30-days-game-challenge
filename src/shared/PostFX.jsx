import { useState, useEffect } from 'react'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

function PostFX() {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if (e.message && e.message.includes('postprocessing')) {
        setHasError(true)
      }
    }
    window.addEventListener('error', handler)
    return () => window.removeEventListener('error', handler)
  }, [])

  if (hasError) return null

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
