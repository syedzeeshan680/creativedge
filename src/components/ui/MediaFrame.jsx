import { useState } from 'react'
import { media as slots } from '../../content/media.js'
import styles from './MediaFrame.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Responsive image frame with a fixed aspect ratio so the layout never jumps.
 *
 * Use with a slot id from content/media.js:   <MediaFrame slot="project1" />
 * or pass values directly:                     <MediaFrame src="/a.jpg" ratio="1 / 1" alt="" />
 * Any custom visual can be passed as children and fills the frame.
 */
export default function MediaFrame({
  slot,
  src,
  alt,
  ratio,
  fit = 'cover',
  position,
  tone,
  radius,
  priority = false,
  showLabel = true,
  className = '',
  children,
}) {
  const config = (slot && slots[slot]) || {}
  const finalSrc = src ?? config.src
  const finalAlt = alt ?? config.alt ?? ''
  const finalTone = tone ?? config.tone ?? 'neutral'
  const [loaded, setLoaded] = useState(false)

  const style = {
    '--media-ratio': ratio ?? config.ratio,
    '--media-fit': fit,
    '--media-position': position ?? config.position,
    '--media-radius': radius,
  }

  return (
    <div className={`${styles.frame} ${finalSrc && !loaded ? styles.loading : ''} ${className}`} style={style}>
      {children ??
        (finalSrc ? (
          <img
            className={styles.img}
            src={withBase(finalSrc)}
            alt={finalAlt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
          />
        ) : (
          <div className={`${styles.placeholder} ${styles[finalTone]}`} role="img" aria-label={finalAlt}>
            {showLabel && <span className={styles.caption}>{slot ?? 'image'}</span>}
          </div>
        ))}
    </div>
  )
}
