import { useEffect, useRef, useState } from 'react'
import { motion, prefersReducedMotion } from '../config/motion.js'

/** Returns [ref, inView]. Uses the reveal settings in config/motion.js. */
export function useInView(options = {}) {
  const ref = useRef(null)
  // Reduced motion or no observer support: content is shown immediately.
  const [inView, setInView] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined',
  )
  const { threshold, rootMargin, once } = { ...motion.reveal, ...options }

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}
