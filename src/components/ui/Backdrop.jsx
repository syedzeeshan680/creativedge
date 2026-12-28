import { media } from '../../content/media.js'
import styles from './Backdrop.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Full-bleed background layer.
 * slot  : media slot id. If it has a `src`, the image/video is shown;
 *         otherwise an animated generated "bloom" in the given tone.
 * tone  : 'ember' | 'forest' | 'ocean' | 'night' | 'plum' (tokens.css §16)
 * src   : an image to show instead of a slot (e.g. a page's hero visual)
 * position : object-position for `src` (default: the slot's, else centre); without it a
 *            parent can set --bd-position from CSS (e.g. per breakpoint)
 * priority : load the image first (above-the-fold heroes) instead of lazily
 * zoom  : 'intro' (zoom-out on load) | 'scroll' (zoom-out with --bd-progress) | null
 */
export default function Backdrop({ slot, src, position, tone = 'ember', zoom = null, grain = true, overlay = true, priority = false, className = '' }) {
  const bg = src ? { src, position } : (slot && media[slot]) || {}
  const toneVars = {
    '--bd-a': `var(--tone-${tone}-a)`,
    '--bd-b': `var(--tone-${tone}-b)`,
    '--bd-c': `var(--tone-${tone}-c)`,
    '--bd-g1': `var(--tone-${tone}-glow-1)`,
    '--bd-g2': `var(--tone-${tone}-glow-2)`,
    '--bd-g3': `var(--tone-${tone}-glow-3)`,
    ...(bg.position ? { '--bd-position': bg.position } : {}),
  }
  const zoomClass = zoom === 'intro' ? styles.intro : zoom === 'scroll' ? styles.scrollZoom : ''

  let content
  if (bg.src && bg.type === 'video') {
    content = <video className={styles.asset} src={withBase(bg.src)} poster={withBase(bg.poster)} autoPlay muted loop playsInline />
  } else if (bg.src) {
    content = <img
        className={styles.asset}
        src={withBase(bg.src)}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
  } else {
    content = (
      <div className={styles.bloom}>
        <span className={`${styles.blob} ${styles.b1}`} />
        <span className={`${styles.blob} ${styles.b2}`} />
        <span className={`${styles.blob} ${styles.b3}`} />
        <span className={`${styles.blob} ${styles.b4}`} />
        <span className={styles.petal} />
        <span className={`${styles.petal} ${styles.petal2}`} />
      </div>
    )
  }

  return (
    <div className={`${styles.backdrop} ${className}`} style={toneVars} aria-hidden="true">
      <div className={`${styles.zoom} ${zoomClass}`}>{content}</div>
      {overlay && <div className={styles.overlay} />}
      {grain && <div className={styles.grain} />}
    </div>
  )
}
