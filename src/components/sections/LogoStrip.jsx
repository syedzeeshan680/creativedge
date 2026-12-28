import { clients } from '../../content/site.js'
import styles from './LogoStrip.module.css'

/**
 * Infinite client marquee (names as wordmarks).
 * To use real logo files, swap the text for <img> tags here.
 */
export default function LogoStrip() {
  const row = [...clients.names, ...clients.names]
  return (
    <section className={styles.strip} data-theme="dark" aria-label={clients.label}>
      <div className={styles.track}>
        {row.map((name, i) => (
          <span key={i} className={styles.cell} aria-hidden={i >= clients.names.length}>
            <span className={styles.mark} aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
    </section>
  )
}
