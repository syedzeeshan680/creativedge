import { useEffect, useRef, useState } from 'react'
import { industries } from '../../content/site.js'
import { pad } from '../../utils/format.js'
import Section from '../layout/Section.jsx'
import Icon from '../ui/Icon.jsx'
import { ArrowLink, Dots, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import MediaFrame from '../ui/MediaFrame.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Industries.module.css'

/** Industry cards in the reference's blog-card style, as a snap scroller. */
export default function Industries() {
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const total = industries.items.length

  useEffect(() => {
    const track = trackRef.current
    const update = () =>
      setEdges({
        start: track.scrollLeft < 4,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
      })
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scroll = (dir) => {
    const track = trackRef.current
    const card = track.firstElementChild
    track.scrollBy({ left: dir * (card?.offsetWidth ?? track.clientWidth), behavior: 'smooth' })
  }

  return (
    <Section id="industries" tone="light">
      <div className={`grid-4 ${styles.head}`}>
        <SectionLabel index={industries.index} className={styles.headLabel}>
          {industries.label}
        </SectionLabel>
        <Reveal as="h2" effect="mask" className={styles.headTitle}>
          <TwoTone parts={industries.heading} className="t-title" block />
        </Reveal>
        <div className={styles.headRight}>
          <TwoTone parts={industries.intro} as="p" className="t-caps" />
          <div className={styles.controls}>
            <ArrowLink href={industries.all.href} className={styles.all}>
              {industries.all.label}
            </ArrowLink>
            <button type="button" className={styles.ctrl} onClick={() => scroll(-1)} disabled={edges.start} aria-label="Previous industries">
              <Icon name="chevronRight" size={16} className={styles.flip} />
            </button>
            <button type="button" className={styles.ctrl} onClick={() => scroll(1)} disabled={edges.end} aria-label="Next industries">
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </div>
      </div>

      <ul ref={trackRef} className={styles.track} aria-label={industries.label}>
        {industries.items.map((item, i) => (
          <Reveal as="li" key={item.title} index={i % 4} className={styles.card} data-media-zoom>
            <div className={styles.cardMeta}>
              <span>
                {pad(i + 1)} / {pad(total)}
              </span>
              <Dots total={3} filled={(i % 3) + 1} />
            </div>
            <div className={styles.media}>
              <MediaFrame slot={item.media} />
            </div>
            <div className={styles.body}>
              <span className={styles.tag}>{item.tag}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={`t-small ${styles.text}`}>{item.text}</p>
              <ArrowLink href={item.href ?? '#contact'} outline className={styles.more}>
                View more
              </ArrowLink>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
