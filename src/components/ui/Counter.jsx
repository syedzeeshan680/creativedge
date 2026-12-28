import { useInView } from '../../hooks/useInView.js'
import { useCountUp } from '../../hooks/useCountUp.js'

const format = (n, decimals) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** Number that counts up when scrolled into view. Timing: config/motion.js → counter */
export default function Counter({ value, decimals = 0, prefix = '', suffix = '', className = '' }) {
  const [ref, inView] = useInView()
  const current = useCountUp(value, inView)

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {prefix}
        {format(current, decimals)}
        {suffix}
      </span>
      <span className="visually-hidden">
        {prefix}
        {format(value, decimals)}
        {suffix}
      </span>
    </span>
  )
}
