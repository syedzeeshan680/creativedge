import { useEffect, useState } from 'react'
import { motion, prefersReducedMotion } from '../config/motion.js'

/** Animates from 0 to `target` once `start` becomes true. */
export function useCountUp(target, start) {
  const [value, setValue] = useState(0)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (!start || reduced) return

    const { durationMs, easing } = motion.counter
    let frame
    const begin = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - begin) / durationMs, 1)
      setValue(easing(progress) * target)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, reduced])

  // Reduced motion: jump straight to the final number.
  return reduced && start ? target : value
}
