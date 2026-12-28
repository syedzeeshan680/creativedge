import Icon from './Icon.jsx'
import styles from './Kit.module.css'
import { withBase } from '../../utils/base.js'


/** Four hairline column lines behind a section (colour: --grid-line). */
export function GridLines({ outer = false }) {
  return (
    <div className={`${styles.lines} ${outer ? styles.outer : ''}`} aria-hidden="true">
      <div className={`container ${styles.linesInner}`}>
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

/** ■ 01 LABEL */
export function SectionLabel({ index, children, className = '' }) {
  return (
    <p className={`${styles.label} ${className}`}>
      <span className={styles.square} aria-hidden="true" />
      {index && <span className={styles.labelIndex}>{index}</span>}
      {children}
    </p>
  )
}

/**
 * Two-tone text from an array: even items muted, odd items strong.
 * ['Case ', 'Studies.'] → muted "Case " + strong "Studies."
 * Pass `startStrong` to flip the order.
 */
export function TwoTone({ parts, as: Tag = 'span', className = '', startStrong = false, block = false }) {
  const list = Array.isArray(parts) ? parts : [parts]
  return (
    <Tag className={className}>
      {list.map((part, i) => {
        const strong = startStrong ? i % 2 === 0 : i % 2 === 1
        return (
          <span key={i} className={strong ? 'tone-strong' : 'tone-muted'} style={block ? { display: 'block' } : undefined}>
            {part}
          </span>
        )
      })}
    </Tag>
  )
}

/** TEXT [orange ▶] link or button. */
export function ArrowLink({ children, href, onClick, outline = false, className = '' }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={withBase(href)} type={href ? undefined : 'button'} onClick={onClick} className={`${styles.arrowLink} ${className}`}>
      {children}
      <span className={`${styles.arrowBox} ${outline ? styles.outline : ''}`} aria-hidden="true">
        <Icon name="chevronRight" size={12} strokeWidth={2.25} />
      </span>
    </Tag>
  )
}

/** ■■■□□ progress squares. */
export function Dots({ total = 5, filled = 1, className = '' }) {
  return (
    <span className={`${styles.dots} ${className}`} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < filled ? styles.on : ''} />
      ))}
    </span>
  )
}

/** ★★★★★ */
export function Stars({ count = 5, size = 12 }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <Icon key={i} name="star" size={size} strokeWidth={0} />
      ))}
    </span>
  )
}

