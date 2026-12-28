import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../config/motion.js'
import Icon from '../ui/Icon.jsx'
import styles from './HeroTiles.module.css'

/**
 * Animated hero background: a staircase of square tiles rising to the right
 * over a softly lit sky. Tiles build in block by block, a random tile lights
 * up every few beats, a soft light follows the cursor and the tile under it
 * lights up (fading out behind it), and a few
 * tiles carry service icons plus one floating status card.
 *
 * Geometry is measured from the layer itself, so the staircase always fills
 * its space at any width. Sizes, colours and timings come from tokens.css
 * ("Hero tile staircase"); the per-breakpoint start and step live in
 * HeroTiles.module.css.
 */

// Stable pseudo-random 0..1 per tile, so each tile keeps its tone between renders
const hash = (c, r) => {
  const v = Math.sin(c * 127.1 + r * 311.7) * 43758.5453
  return v - Math.floor(v)
}

// Tile tone (0 = darkest pane, 1 = lightest): mostly mid tones with a few
// clearly darker and lighter panes, drifting a little lighter to the bottom-right.
const toneOf = (c, r, x, y, width, height) => {
  const n = hash(c, r)
  const base = n < 0.14 ? 0.05 : n > 0.9 ? 0.85 : 0.28 + (n - 0.14) * 0.45
  const pos = (x / width) * 0.15 + (y / height) * 0.15 - 0.15
  return Math.min(1, Math.max(0, base + pos))
}

const num = (cs, name, fallback) => {
  const v = parseFloat(cs.getPropertyValue(name))
  return Number.isFinite(v) ? v : fallback
}

function buildLayout(el, probe, host) {
  const box = el.getBoundingClientRect()
  const { width, height } = box
  const { width: maxSize, height: navClear } = probe.getBoundingClientRect()
  if (!width || !height || !maxSize) return null
  const cs = getComputedStyle(el)
  const start = num(cs, '--hero-tile-start', 0.5)
  const base = Math.round(num(cs, '--hero-tile-base', 2))
  const fixedCols = Math.round(num(cs, '--hero-tile-cols', 0)) // 0 = fill from --hero-tile-start
  const plateau = Math.round(num(cs, '--hero-tile-plateau', -1)) // column that repeats the previous height
  const gap = 16

  // With a fixed column count the tallest column should just reach the nav
  // strip, so the tile shrinks if the hero is short.
  const rowsNeeded = fixedCols ? base + fixedCols - 1 - (plateau > 0 && plateau < fixedCols ? 1 : 0) : 0
  const size = rowsNeeded ? Math.min(maxSize, Math.floor((height - navClear) / rowsNeeded)) : maxSize

  // Hero copy (elements marked data-tiles-avoid), measured live.
  const avoid = [...(host?.querySelectorAll('[data-tiles-avoid]') ?? [])]
    .map((n) => n.getBoundingClientRect())
    .filter((r) => r.height > 0)
    .map((r) => ({ x1: r.left - box.left - gap, x2: r.right - box.left + gap, y1: r.top - box.top - gap, y2: r.bottom - box.top + gap }))

  const cols = fixedCols || Math.max(1, Math.ceil((width * (1 - start)) / size))
  const maxRows = Math.max(1, Math.floor((height - navClear) / size)) // keep the nav strip clear
  const columns = []
  const tiles = []
  for (let c = 0; c < cols; c++) {
    const x = Math.round(width - (cols - c) * size)
    let h = Math.min(maxRows, base + c - (plateau > 0 && c >= plateau ? 1 : 0))
    // A column under the copy stops below it, so no tile sits behind text.
    for (const r of avoid) {
      if (x < r.x2 && x + size > r.x1) h = Math.min(h, Math.max(0, Math.floor((height - r.y2) / size)))
    }
    const top = Math.round(height - h * size)
    columns.push({ x, h, top })
    for (let r = 0; r < h; r++) {
      tiles.push({ k: `${c}-${r}`, c, r, x, y: Math.round(height - (r + 1) * size) })
    }
  }
  return { width, height, size, avoid, columns, tiles, plateau }
}

export default function HeroTiles({ icons = [], card, hostRef }) {
  const ref = useRef(null)
  const probeRef = useRef(null)
  const [layout, setLayout] = useState(null)

  // Measure (and re-measure on resize).
  useEffect(() => {
    const el = ref.current
    const probe = probeRef.current
    if (!el || !probe) return
    const measure = () => setLayout(buildLayout(el, probe, hostRef?.current))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [hostRef])

  // Ambient: a random plain tile lights up, then fades back.
  useEffect(() => {
    const el = ref.current
    if (!el || !layout || prefersReducedMotion()) return
    const every = num(getComputedStyle(el), '--hero-tile-ambient', 1100)
    const timers = new Set()
    const id = setInterval(() => {
      const pool = el.querySelectorAll(`[data-plain]`)
      if (!pool.length) return
      const tile = pool[Math.floor(Math.random() * pool.length)]
      tile.classList.add(styles.lit)
      const t = setTimeout(() => {
        tile.classList.remove(styles.lit)
        timers.delete(t)
      }, every * 1.8)
      timers.add(t)
    }, every)
    return () => {
      clearInterval(id)
      timers.forEach(clearTimeout)
    }
  }, [layout])

  // Cursor: spotlight position + the tile under the pointer. Listens on the
  // whole hero because the text layer sits above the tiles.
  useEffect(() => {
    const el = ref.current
    const host = hostRef?.current
    if (!el || !host || !layout || prefersReducedMotion()) return
    let frame
    let hot = null
    const trail = Math.max(0, num(getComputedStyle(el), '--hero-tile-trail', 1100))
    const timers = new Set()
    const clearHot = () => {
      if (hot) {
        // leave a fading light behind on the tile the cursor just left
        const left = hot
        left.classList.add(styles.trail)
        left.classList.remove(styles.hot)
        const t = setTimeout(() => {
          left.classList.remove(styles.trail)
          timers.delete(t)
        }, trail)
        timers.add(t)
      }
      hot = null
    }
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect()
        const mx = e.clientX - box.left
        const my = e.clientY - box.top
        el.style.setProperty('--mx', `${mx}px`)
        el.style.setProperty('--my', `${my}px`)
        el.style.setProperty('--spot-on', '1')
        const { columns, size, height } = layout
        const c = Math.floor((mx - columns[0].x) / size)
        const r = Math.floor((height - my) / size)
        const next = c >= 0 && c < columns.length && r >= 0 && r < columns[c].h ? el.querySelector(`[data-k="${c}-${r}"]`) : null
        if (next !== hot) {
          clearHot()
          if (next) {
            next.classList.remove(styles.trail)
            next.classList.add(styles.hot)
            hot = next
          }
        }
      })
    }
    const onLeave = () => {
      el.style.setProperty('--spot-on', '0')
      clearHot()
    }
    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    return () => {
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
    }
  }, [layout, hostRef])

  // Icons sit on the step edge: the top tile of a run of neighbouring columns.
  // The middle one is highlighted and carries the floating card.
  const iconAt = new Map()
  let featured = null
  let cardPos = null
  if (layout) {
    const { columns, size, width, height, avoid, plateau } = layout
    const steps = columns.map((col, c) => ({ ...col, c })).filter((col) => col.h > 0 && col.x >= 0 && col.top > size * 0.5)
    // One icon per step, from the lowest visible step upward
    const n = Math.min(icons.length, Math.max(0, steps.length - 1))
    const unique = steps.slice(0, n)
    unique.forEach((col, i) => iconAt.set(`${col.c}-${col.h - 1}`, icons[i]))

    if (unique.length) {
      // The step just before the plateau is highlighted (else the middle one)
      const mid = unique.find((col) => col.c === plateau - 1) ?? unique[Math.floor(unique.length / 2)]
      featured = `${mid.c}-${mid.h - 1}`
      if (card) {
        const right = mid.x + size
        const bottom = mid.top - size * 0.16
        const cardBox = { x1: right - 250, x2: right, y1: bottom - 80, y2: bottom }
        const hitsCopy = avoid.some((r) => cardBox.x1 < r.x2 && cardBox.x2 > r.x1 && cardBox.y1 < r.y2 && cardBox.y2 > r.y1)
        if (!hitsCopy && cardBox.y1 > size) cardPos = { right: width - right, bottom: height - bottom }
      }
    }
  }

  const maxBeam = layout ? Math.min(2, layout.columns.length - 1) : 0

  // Outline of the staircase: the main cursor light is clipped to it, so it is
  // bright on the blocks; a much fainter copy shows everywhere else.
  let stairClip
  if (layout?.columns.length) {
    const { columns, width, height } = layout
    const pts = [`${columns[0].x}px ${height}px`]
    columns.forEach((col, i) => {
      const x2 = i + 1 < columns.length ? columns[i + 1].x : width
      pts.push(`${col.x}px ${col.top}px`, `${x2}px ${col.top}px`)
    })
    pts.push(`${width}px ${height}px`)
    stairClip = `polygon(${pts.join(', ')})`
  }

  return (
    <div ref={ref} className={styles.layer} style={layout ? { '--tile-px': `${layout.size}px`, '--W': `${layout.width}px`, '--H': `${layout.height}px` } : undefined} aria-hidden="true">
      <span ref={probeRef} className={styles.probe} />
      <div className={styles.sky}>
        <i className={`${styles.light} ${styles.deep}`} />
        <i className={`${styles.light} ${styles.haze}`} />
        <i className={`${styles.light} ${styles.pool}`} />
      </div>
      <div className={`${styles.cursor} ${styles.cursorSoft}`} />
      <div className={styles.cursorClip} style={stairClip ? { clipPath: stairClip } : undefined}>
        <div className={styles.cursor} />
      </div>

      {layout &&
        [1, 3].slice(0, maxBeam).map((c, i) => {
          const col = layout.columns[c]
          return col ? <span key={c} className={styles.beam} style={{ left: col.x, height: col.top, '--b': i }} /> : null
        })}

      {layout?.tiles.map(({ k, c, r, x, y }) => {
        const icon = iconAt.get(k)
        // The top edge of each step is drawn bright (the left edges stay faint)
        const rimTop = r === layout.columns[c].h - 1
        return (
          <span
            key={k}
            data-k={k}
            data-plain={icon ? undefined : ''}
            className={[styles.tile, rimTop && styles.rimTop, k === featured && styles.featured].filter(Boolean).join(' ')}
            style={{
              left: x,
              top: y,
              width: layout.size,
              height: layout.size,
              '--tx': `${x}px`,
              '--ty': `${y}px`,
              '--d': c + r,
              '--tone': toneOf(c, r, x, y, layout.width, layout.height).toFixed(3),
            }}
          >
            {icon && <Icon name={icon} solid size={24} />}
          </span>
        )
      })}

      {cardPos && (
        <div className={styles.card} style={cardPos}>
          <span className={styles.cardDot} />
          <span className={styles.cardText}>
            <span className={styles.cardTitle}>{card.title}</span>
            <span className={styles.cardMeta}>{card.meta}</span>
          </span>
        </div>
      )}
    </div>
  )
}
