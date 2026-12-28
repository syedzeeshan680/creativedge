import { brand, footer, nav } from '../../content/site.js'
import { withBase } from '../../utils/base.js'
import styles from './Footer.module.css'

/**
 * Tiles per column of the staircase on the footer's top edge, left to right.
 * Each number is one tile's tone (0–1), bottom tile first; it echoes the hero.
 */
const STAIRS = [[0], [0.5, 0.15], [0.1, 0.7, 0.3], [0.4, 0, 0.55, 0.9]]

/** Site footer (every page): blue slab whose top edge is the hero's staircase. */
export default function Footer() {
  const [user, domain] = brand.email.split('@')
  return (
    <footer className={styles.footer}>
      <div className={styles.stairs} aria-hidden="true">
        {STAIRS.map((column, c) => (
          <div key={c} className={styles.step}>
            {column.map((tone, r) => (
              <span key={r} style={{ '--tone': tone }} />
            ))}
          </div>
        ))}
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.reach}>
          <p className={styles.prompt}>{footer.prompt}</p>
          <a href={`mailto:${brand.email}`} className={styles.email}>
            {/* Narrow screens wrap after the @, never inside a word */}
            {user}@<wbr />
            {domain}
          </a>
          {brand.phone && (
            <a href={`tel:${brand.phone.replace(/[^\d+]/g, '')}`} className={styles.phone}>
              {brand.phone}
            </a>
          )}
        </div>

        <nav className={styles.links} aria-label="Footer">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className={styles.colTitle}>{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={withBase(l.href)}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {footer.offices.length > 0 && (
          <div className={styles.offices}>
            {footer.offices.map((o) => (
              <div key={o.city}>
                <p className={styles.colTitle}>{o.city}</p>
                <p>{o.address}</p>
              </div>
            ))}
          </div>
        )}

        <div className={styles.bottom}>
          <span>{brand.copyright}</span>
          <ul>
            {[...nav.socials, ...footer.legal].map((l) => (
              <li key={l.label}>
                <a href={withBase(l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.markRow} aria-hidden="true">
          <p className={styles.mark}>{brand.wordmark}</p>
        </div>
      </div>
    </footer>
  )
}
