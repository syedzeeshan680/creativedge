import { useRef } from 'react'
import styles from './Footer.module.css'

/**
 * Big brand name at the bottom of the page. Letters near the pointer grow
 * upward and turn blue, stepping down on both sides like the hero's staircase.
 * Look and reach: tokens.css → --footer-mark-*.
 */
export default function FooterWordmark({ text }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const mark = ref.current
    const reach = parseFloat(getComputedStyle(mark).getPropertyValue('--footer-mark-reach')) || 2.5
    const radius = (mark.clientWidth / text.length) * reach
    // Read every position first, then write, so the browser lays out once
    const letters = [...mark.children].map((el) => {
      const box = el.getBoundingClientRect()
      return [el, Math.abs(e.clientX - (box.left + box.width / 2))]
    })
    letters.forEach(([el, distance]) => el.style.setProperty('--p', Math.max(0, 1 - distance / radius).toFixed(3)))
  }

  const onLeave = () => {
    for (const el of ref.current.children) el.style.setProperty('--p', 0)
  }

  return (
    <div className={styles.markRow} aria-hidden="true" onPointerDown={onMove} onPointerMove={onMove} onPointerLeave={onLeave} onPointerCancel={onLeave}>
      <p ref={ref} className={styles.mark}>
        {[...text].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </p>
    </div>
  )
}
