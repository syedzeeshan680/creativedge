import { hero, nav, testimonials } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import Section from '../layout/Section.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { Dots, SectionLabel, Stars, TwoTone } from '../ui/Kit.jsx'
import MediaFrame from '../ui/MediaFrame.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Testimonials.module.css'

function Card({ t }) {
  return (
    <Reveal as="figure" className={styles.card}>
      <div className={styles.cardTop}>
        <MediaFrame slot={t.media} showLabel={false} className={styles.avatar} />
        <span className={styles.company}>{t.company}</span>
      </div>
      <figcaption>
        <p className={styles.name}>{t.name}</p>
        <p className={styles.role}>{t.role}</p>
      </figcaption>
      <div>
        <Stars />
        <blockquote className={styles.quote}>{t.quote}</blockquote>
      </div>
      <p className={styles.location}>{t.location}</p>
    </Reveal>
  )
}

/** Sticky heading + two staggered columns of quote cards + ratings strip. */
export default function Testimonials() {
  const { open } = useBookCall()
  const { rating } = testimonials
  // Split cards across two columns: 0,2,4… left / 1,3,5… right
  const cols = [testimonials.items.filter((_, i) => i % 2 === 0), testimonials.items.filter((_, i) => i % 2 === 1)]

  return (
    <Section id="testimonials" tone="light">
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.side}>
          <div className={styles.sticky}>
            <SectionLabel index={testimonials.index}>{testimonials.label}</SectionLabel>
            <Reveal as="h2" effect="mask">
              <TwoTone parts={testimonials.heading} className="t-title" block />
            </Reveal>
            <TwoTone parts={testimonials.intro} as="p" className="t-caps" />
            <div className={styles.rating}>
              <span>
                <span className={styles.score}>
                  {rating.score}
                  <span>{rating.outOf}</span>
                </span>{' '}
                <Dots total={5} filled={5} />
                <span className={styles.ratingNote}>
                  {rating.note} <strong>{rating.highlight}</strong> · {hero.rating.highlight}
                </span>
              </span>
            </div>
            <BlockButton label={nav.ctaButton.label} suffix={nav.ctaButton.suffix} onClick={open} />
          </div>
        </div>

        <div className={styles.columns}>
          {cols.map((col, ci) => (
            <div key={ci} className={styles.col}>
              {col.map((t) => (
                <Card key={t.name} t={t} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={`grid-4 ${styles.ratings}`}>
        {testimonials.ratings.map((r, i) => (
          <Reveal key={r.platform} index={i} className={styles.ratingCell}>
            <span className={styles.platform}>{r.platform}</span>
            <span className={styles.platformScore}>{r.score}</span>
            <p className="t-small">{r.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
