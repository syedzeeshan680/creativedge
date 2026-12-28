import { about } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import BlockButton from '../ui/BlockButton.jsx'
import MediaFrame from '../ui/MediaFrame.jsx'
import styles from './CompanyCard.module.css'

/** Image card with overlapping CTA + name + info rows (used in About and Contact). */
export default function CompanyCard({ className = '' }) {
  const { open } = useBookCall()
  const c = about.card
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.media}>
        <MediaFrame slot={c.media} showLabel={false} />
        <BlockButton label={c.cta.label} suffix={c.cta.suffix} className={styles.cta} onClick={open} />
      </div>
      <div className={styles.body}>
        <p className={styles.name}>
          <span className={styles.square} aria-hidden="true" />
          {c.name}
        </p>
        <dl className={styles.rows}>
          {c.rows.map((r) => (
            <div key={r.label} className={styles.row}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
