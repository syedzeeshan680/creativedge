import Icon from './Icon.jsx'
import styles from './SoftButton.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Soft-rounded button: `primary` (blue, rim highlight + glow) or `secondary`
 * (glass outline). Renders an <a> when `href` is given. `arrow` adds a
 * chevron that nudges right on hover. Styling: tokens.css → "15b. Buttons".
 */
export default function SoftButton({ children, variant = 'primary', href, arrow = false, className = '', ...rest }) {
  const classes = [styles.btn, styles[variant], className].filter(Boolean).join(' ')
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Icon name="chevronRight" size={16} strokeWidth={2} className={styles.arrow} />}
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
