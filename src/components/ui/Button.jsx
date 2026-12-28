import Icon from './Icon.jsx'
import styles from './Button.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Pill button. Renders <a> when `href` is given, otherwise <button>.
 * variant: 'primary' (accent) | 'dark' (inverted) | 'outline'
 * size: 'md' | 'small'
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon = 'arrow',
  block = false,
  className = '',
  ...rest
}) {
  const classes = [
    styles.button,
    variant !== 'primary' && styles[variant],
    size === 'small' && styles.small,
    !icon && styles.noIcon,
    block && styles.block,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className={styles.label}>
        <span className={styles.labelInner}>{children}</span>
        <span className={styles.labelInner} aria-hidden="true">
          {children}
        </span>
      </span>
      {icon && (
        <span className={styles.icon}>
          <Icon name={icon} size={size === 'small' ? 14 : 16} />
        </span>
      )}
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

/** Inline text link with underline sweep and arrow. */
export function TextLink({ children, href = '#', className = '', ...rest }) {
  return (
    <a href={withBase(href)} className={`${styles.link} ${className}`} {...rest}>
      {children}
      <Icon name="arrowUpRight" size={14} />
    </a>
  )
}
