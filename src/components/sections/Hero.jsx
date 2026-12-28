import { useEffect, useRef } from 'react'
import { brand, cro, hero } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import { prefersReducedMotion } from '../../config/motion.js'
import SoftButton from '../ui/SoftButton.jsx'
import HeroTiles from './HeroTiles.jsx'
import styles from './Hero.module.css'

export default function Hero() {
  const ref = useRef(null)

  // Scroll parallax: writes a CSS variable, no React re-render.
  useEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return
    let frame
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, node.offsetHeight)
        node.style.setProperty('--hero-scroll', `${y}px`)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const { tagline, secondary } = hero
  const { open } = useBookCall()

  return (
    <section id="top" ref={ref} className={styles.hero} data-theme="dark">
      {/* ---------- Background layers */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.parallax}>
          <HeroTiles icons={hero.tiles.icons} card={hero.tiles.card} hostRef={ref} />
        </div>
        <div className={styles.blur}>
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* ---------- Content: left-aligned copy over the tile staircase */}
      <div className={`container ${styles.content}`}>
        <div className={styles.copy} data-tiles-avoid>
          <h1 className={`${styles.title} ${styles.in}`} style={{ '--i': 0 }}>
            {hero.title}
            <span className="visually-hidden"> | {brand.name}</span>
          </h1>

          <span className={`${styles.rule} ${styles.in}`} style={{ '--i': 1 }} aria-hidden="true" />

          <p className={`${styles.lead} ${styles.in}`} style={{ '--i': 1 }}>
            {tagline.strong} {tagline.muted}
          </p>

          <div className={`${styles.actions} ${styles.in}`} style={{ '--i': 2 }}>
            <SoftButton onClick={() => open()}>{cro.heroCta.label}</SoftButton>
            <SoftButton variant="secondary" href={secondary.href}>
              {secondary.label}
            </SoftButton>
          </div>
        </div>
      </div>
    </section>
  )
}
