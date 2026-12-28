import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../config/motion.js'

/**
 * Words turn from muted to strong as the block scrolls through the viewport
 * (the reference's mission statement effect).
 * start/end: viewport fractions where the reveal begins / completes.
 */
export default function ScrollRevealText({ text, as: Tag = 'p', className = '', start = 0.85, end = 0.35 }) {
  const ref = useRef(null)
  const words = text.split(' ')
  const [active, setActive] = useState(() => (prefersReducedMotion() ? words.length : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return
    const node = ref.current
    let frame
    const update = () => {
      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight
      const from = vh * start
      const to = vh * end - rect.height
      const progress = Math.min(1, Math.max(0, (from - rect.top) / (from - to)))
      setActive(Math.round(progress * words.length))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [words.length, start, end])

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            color: i < active ? 'var(--color-text)' : 'var(--color-text-subtle)',
            transition: 'color var(--motion-duration-base) var(--motion-ease-standard)',
          }}
        >
          {w}{' '}
        </span>
      ))}
    </Tag>
  )
}
