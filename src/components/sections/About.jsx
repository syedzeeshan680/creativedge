import { useEffect, useRef, useState } from 'react'
import { about } from '../../content/site.js'
import Section from '../layout/Section.jsx'
import Counter from '../ui/Counter.jsx'
import { Dots, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import ScrollRevealText from '../ui/ScrollRevealText.jsx'
import CompanyCard from './CompanyCard.jsx'
import styles from './About.module.css'

/**
 * Sticky company card + scroll-revealed statement + animated stats.
 * The section turns dark once the stat cards reach the middle of the screen
 * (and back to light when you scroll up past that point).
 */
export default function About() {
  const statsRef = useRef(null)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    let frame
    const check = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setDark(el.getBoundingClientRect().top < window.innerHeight * 0.55)
      })
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Section id="about" tone={dark ? 'dark' : 'light'} lines="outer" className={styles.themed}>
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.side}>
          <Reveal effect="fade" className={styles.sticky}>
            <CompanyCard />
          </Reveal>
        </div>

        <div className={styles.main}>
          <div className={styles.metaRow}>
            <SectionLabel>{about.label}</SectionLabel>
            <span className={styles.meta}>{about.meta}</span>
          </div>

          <ScrollRevealText text={about.statement} className={styles.statement} />

          <TwoTone parts={about.statsHeading} as="h2" className={`t-caps ${styles.statsHeading}`} />

          <div ref={statsRef} className={styles.stats}>
            {about.stats.map((s, i) => (
              <Reveal key={s.label} index={i} className={styles.stat}>
                <div className={styles.statTop}>
                  <span className={styles.statLabel}>{s.label}</span>
                  <Dots total={3} filled={(i % 3) + 1} />
                </div>
                <div>
                  <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} className={styles.value} />
                  <p className={`${styles.caption} t-small`}>{s.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
