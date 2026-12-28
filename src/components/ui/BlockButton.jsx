import Icon from './Icon.jsx'
import styles from './BlockButton.module.css'
import { withBase } from '../../utils/base.js'

/**
 * [ LABEL /suffix ][▶]
 * variant: 'dark' (default, orange box) | 'light' (grey, black box) | 'accent' (orange, white box)
 */
export default function BlockButton({ label, suffix, href, variant = 'dark', full = false, className = '', ...rest }) {
  const classes = [styles.btn, variant !== 'dark' && styles[variant], full && styles.full, className].filter(Boolean).join(' ')
  const text = (
    <>
      {label}
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </>
  )
  const content = (
    <>
      <span className={styles.label}>
        <span className={styles.roll}>
          <span className={styles.rollInner}>{text}</span>
          <span className={styles.rollInner} aria-hidden="true">
            {text}
          </span>
        </span>
      </span>
      <span className={styles.box} aria-hidden="true">
        <Icon name="chevronRight" size={18} strokeWidth={2} />
      </span>
    </>
  )

  return href ? (
    <a href={withBase(href)} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
