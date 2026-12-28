import styles from './Tag.module.css'

/** Small pill label. variant: 'outline' | 'soft' | 'accent' | 'success' */
export default function Tag({ children, variant = 'outline', dot = false, className = '' }) {
  const classes = [styles.tag, styles[variant], dot && styles.dot, className].filter(Boolean).join(' ')
  return <span className={classes}>{children}</span>
}
