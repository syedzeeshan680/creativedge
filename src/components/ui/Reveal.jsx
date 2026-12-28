import { useInView } from '../../hooks/useInView.js'
import styles from './Reveal.module.css'

/**
 * Scroll-entrance wrapper.
 * effect: 'up' | 'fade' | 'scale' | 'mask'
 * index : position in a list; multiplied by --motion-stagger for a cascade.
 */
export default function Reveal({ as: Tag = 'div', effect = 'up', index = 0, delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView()
  const classes = [styles.reveal, styles[effect], inView && styles.visible, className].filter(Boolean).join(' ')

  return (
    <Tag
      ref={ref}
      className={classes}
      style={{ '--reveal-delay': `calc(${index} * var(--motion-stagger) + ${delay}ms)`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
