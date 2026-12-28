/**
 * Content-matched SVG visuals for every page and home media slot.
 *
 *   npm run visuals            → public/media/visuals/<group>/<slug>.svg (1600×900 hero backdrops)
 *                                public/media/home/<slot>.svg            (home page slots)
 *                                public/media/og/<name>.svg              (1200×630 share images, PNGs: npm run og)
 *
 * Colours and fonts are read from src/styles/tokens.css, so the art follows
 * the design system. Each page gets a motif that matches its topic (game
 * controller, AI network, chain, cloud …) and a hash-based variation, placed
 * in the open space between the hero title and its intro copy (Backdrop position 72%).
 * Replace any visual with a photo/render via pageMedia / media in src/content/media.js.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT, getRoutes } from './routes.mjs'

const { brand } = await import(pathToFileURL(path.join(ROOT, 'src/content/site.js')).href)

/* ---------- tokens ---------- */
const css = readFileSync(path.join(ROOT, 'src/styles/tokens.css'), 'utf8')
const token = (name) => {
  const m = css.match(new RegExp(`--${name}:\\s*([^;]+);`))
  if (!m) throw new Error(`token --${name} not found in tokens.css`)
  return m[1].trim()
}
const C = {
  ink: token('palette-ink-950'),
  paper: token('palette-paper-0'),
  sand: token('palette-blue-300'),   // secondary sparks (light blue)
  accent: token('palette-blue-500'),
  accent2: token('palette-blue-600'),
}
const FONT = token('font-display').replace(/'/g, '')
const TONE_NAMES = ['ember', 'forest', 'ocean', 'night', 'plum']
const tone = (name) => ({
  a: token(`tone-${name}-a`),
  b: token(`tone-${name}-b`),
  c: token(`tone-${name}-c`),
  g1: token(`tone-${name}-glow-1`),
  g2: token(`tone-${name}-glow-2`),
  g3: token(`tone-${name}-glow-3`),
})

/* ---------- helpers ---------- */
const hash = (s) => {
  let h = 2166136261
  for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619)
  return h >>> 0
}
const rng = (seed) => () => {
  seed = (Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x6d2b79f5) >>> 0
  return (seed % 10000) / 10000
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const r1 = (n) => Math.round(n * 10) / 10

/* Line-art style shared by every motif (drawn in a 600×600 box around 0,0). */
const LINE = `fill="none" stroke="${C.paper}" stroke-opacity="0.82" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`
const THIN = `fill="none" stroke="${C.paper}" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`
const DOT = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.accent}"/>`
const ACC = `fill="${C.accent}"`
const PANEL = `fill="${C.paper}" fill-opacity="0.06" stroke="${C.paper}" stroke-opacity="0.82" stroke-width="5" stroke-linejoin="round"`

/* ---------- motifs ---------- */
const MOTIFS = {
  cubes: () => {
    const cube = (x, y, s, hot) => {
      const h = s * 0.58
      return `<g transform="translate(${x} ${y})">
        <path d="M0 ${-s} L${s * 0.87} ${-h / 1.16} L0 0 L${-s * 0.87} ${-h / 1.16} Z" ${hot ? `${ACC} fill-opacity="0.9"` : `fill="${C.paper}" fill-opacity="0.12"`} stroke="${C.paper}" stroke-opacity="0.8" stroke-width="4" stroke-linejoin="round"/>
        <path d="M${-s * 0.87} ${-h / 1.16} L0 0 L0 ${s} L${-s * 0.87} ${s - h / 1.16} Z" fill="${C.paper}" fill-opacity="0.05" stroke="${C.paper}" stroke-opacity="0.8" stroke-width="4" stroke-linejoin="round"/>
        <path d="M${s * 0.87} ${-h / 1.16} L0 0 L0 ${s} L${s * 0.87} ${s - h / 1.16} Z" fill="${C.ink}" fill-opacity="0.2" stroke="${C.paper}" stroke-opacity="0.8" stroke-width="4" stroke-linejoin="round"/>
      </g>`
    }
    return cube(0, 20, 150, true) + cube(-190, 150, 90, false) + cube(200, 170, 70, false) + cube(170, -190, 55, false)
  },
  controller: () => `
    <path d="M-150 -90 H150 C230 -90 270 -20 285 70 C300 160 270 220 215 220 C170 220 150 170 110 130 H-110 C-150 170 -170 220 -215 220 C-270 220 -300 160 -285 70 C-270 -20 -230 -90 -150 -90 Z" ${PANEL}/>
    <path d="M-175 10 V90 M-215 50 H-135" ${LINE} stroke-width="14"/>
    ${DOT(150, 20, 20)}${DOT(200, 70, 20)}<circle cx="100" cy="70" r="20" ${THIN} stroke-width="5"/><circle cx="150" cy="120" r="20" ${THIN} stroke-width="5"/>
    <path d="M-40 -150 Q0 -190 40 -150" ${THIN}/><path d="M-80 -200 Q0 -270 80 -200" ${THIN}/>`,
  ai: () => {
    const layers = [[-230, [-120, 0, 120]], [-80, [-200, -70, 70, 200]], [80, [-200, -70, 70, 200]], [230, [-60, 60]]]
    let lines = ''
    let nodes = ''
    layers.forEach(([x, ys], li) => {
      const next = layers[li + 1]
      if (next) for (const y of ys) for (const y2 of next[1]) lines += `<path d="M${x} ${y} L${next[0]} ${y2}" ${THIN} stroke-width="2.5"/>`
      ys.forEach((y, i) => (nodes += (li + i) % 3 === 0 ? DOT(x, y, 22) : `<circle cx="${x}" cy="${y}" r="22" fill="${C.ink}" fill-opacity="0.5" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="5"/>`))
    })
    return lines + nodes
  },
  chain: () => {
    const link = (x, y, rot, hot) => `<rect x="-110" y="-55" width="220" height="110" rx="55" transform="translate(${x} ${y}) rotate(${rot})" ${hot ? `fill="none" stroke="${C.accent}" stroke-width="12"` : `${LINE} stroke-width="12"`}/>`
    return link(-170, 90, -30, false) + link(0, 0, -30, true) + link(170, -90, -30, false) +
      `<path d="M-250 -170 l40 -24 l40 24 v46 l-40 24 l-40 -24 Z" ${THIN}/><path d="M200 140 l40 -24 l40 24 v46 l-40 24 l-40 -24 Z" ${THIN}/>`
  },
  cloud: () => `
    <path d="M-170 120 C-260 120 -270 10 -190 -10 C-200 -110 -80 -150 -30 -80 C10 -170 170 -150 165 -40 C250 -40 270 120 170 120 Z" ${PANEL}/>
    <path d="M-60 210 V60 M-100 100 L-60 60 L-20 100" ${LINE}/><path d="M70 230 V80 M30 120 L70 80 L110 120" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    ${DOT(-60, 230, 10)}${DOT(70, 250, 10)}`,
  phone: () => `
    <rect x="-140" y="-260" width="280" height="520" rx="44" ${PANEL}/>
    <path d="M-40 -230 H40" ${LINE}/>
    <rect x="-100" y="-180" width="200" height="120" rx="18" ${ACC} fill-opacity="0.9"/>
    <rect x="-100" y="-30" width="90" height="90" rx="16" ${THIN}/><rect x="10" y="-30" width="90" height="90" rx="16" ${THIN}/>
    <path d="M-100 100 H100 M-100 140 H40 M-100 180 H70" ${THIN}/>
    <rect x="170" y="-120" width="150" height="90" rx="20" ${THIN}/><path d="M195 -90 H290 M195 -60 H260" ${THIN}/>`,
  browser: () => `
    <rect x="-290" y="-200" width="580" height="400" rx="26" ${PANEL}/>
    <path d="M-290 -140 H290" ${LINE}/>${DOT(-250, -170, 9)}<circle cx="-220" cy="-170" r="9" ${THIN}/><circle cx="-190" cy="-170" r="9" ${THIN}/>
    <rect x="-250" y="-100" width="250" height="150" rx="14" ${ACC} fill-opacity="0.9"/>
    <path d="M40 -90 H250 M40 -50 H210 M40 -10 H230" ${THIN}/>
    <rect x="-250" y="80" width="150" height="80" rx="12" ${THIN}/><rect x="-75" y="80" width="150" height="80" rx="12" ${THIN}/><rect x="100" y="80" width="150" height="80" rx="12" ${THIN}/>`,
  cart: () => `
    <path d="M-270 -170 H-190 L-130 110 H190 L240 -90 H-170" ${LINE} stroke-width="8"/>
    <path d="M-150 10 H215" ${THIN}/>
    <circle cx="-100" cy="190" r="34" ${LINE}/><circle cx="160" cy="190" r="34" ${LINE}/>
    <rect x="-60" y="-210" width="110" height="110" rx="12" ${ACC} fill-opacity="0.9" transform="rotate(-8 -5 -155)"/>
    <rect x="70" y="-170" width="80" height="80" rx="10" ${THIN} transform="rotate(10 110 -130)"/>`,
  pen: () => `
    <path d="M-280 170 C-150 -200 120 260 280 -150" ${THIN} stroke-width="4"/>
    <circle cx="-280" cy="170" r="14" ${THIN}/><circle cx="280" cy="-150" r="14" ${THIN}/><path d="M-280 170 L-180 -60 M280 -150 L150 120" ${THIN} stroke-dasharray="8 10"/>
    <g transform="rotate(35)"><path d="M0 -230 L70 -40 L0 120 L-70 -40 Z" ${PANEL}/><path d="M0 -230 V40" ${LINE}/>${DOT(0, 40, 16)}
    <rect x="-80" y="120" width="160" height="70" rx="10" ${ACC} fill-opacity="0.9"/></g>`,
  health: () => `
    <path d="M-60 -240 H60 V-120 H180 V0 H60 V120 H-60 V0 H-180 V-120 H-60 Z" ${PANEL}/>
    <path d="M-60 -240 H60 V-120 H180 V0 H60 V120 H-60 V0 H-180 V-120 H-60 Z" fill="${C.accent}" fill-opacity="0.85" transform="translate(-60 -60) scale(0.5) translate(60 60)"/>
    <path d="M-300 220 H-120 L-80 150 L-30 290 L20 190 L50 220 H300" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  chart: () => `
    <path d="M-280 230 H290 M-280 230 V-240" ${THIN}/>
    <rect x="-230" y="80" width="80" height="150" rx="10" ${PANEL}/><rect x="-110" y="-10" width="80" height="240" rx="10" ${PANEL}/>
    <rect x="10" y="40" width="80" height="190" rx="10" ${PANEL}/><rect x="130" y="-120" width="80" height="350" rx="10" ${ACC} fill-opacity="0.9"/>
    <path d="M-250 20 L-70 -110 L50 -60 L250 -230" ${LINE}/><path d="M200 -235 H252 V-185" ${LINE}/>
    ${DOT(-70, -110, 12)}${DOT(50, -60, 12)}`,
  cap: () => `
    <path d="M0 -190 L300 -60 L0 70 L-300 -60 Z" ${PANEL}/>
    <path d="M-180 0 V140 C-120 210 120 210 180 140 V0" ${LINE}/>
    <path d="M250 -40 V140" ${LINE}/><rect x="232" y="140" width="36" height="70" rx="8" ${ACC}/>
    <path d="M-220 250 H220" ${THIN}/>`,
  bowl: () => `
    <path d="M-260 110 C-260 -100 260 -100 260 110 Z" ${PANEL}/>
    <path d="M-300 110 H300" ${LINE} stroke-width="8"/><circle cx="0" cy="-120" r="26" ${ACC}/>
    <path d="M-150 30 C-150 -40 -80 -70 -30 -70" ${THIN}/>
    <path d="M-120 -230 C-100 -260 -140 -280 -120 -310 M0 -210 C20 -240 -20 -260 0 -290 M120 -230 C140 -260 100 -280 120 -310" ${THIN}/>
    <path d="M-220 170 H220" ${THIN}/>`,
  plane: () => `
    <g transform="rotate(-30)"><path d="M-260 0 C-260 -26 -230 -34 -200 -34 H170 C240 -34 280 -10 280 0 C280 10 240 34 170 34 H-200 C-230 34 -260 26 -260 0 Z" ${PANEL}/>
    <path d="M40 -34 L-60 -220 H-10 L130 -34 M40 34 L-60 220 H-10 L130 34 M-200 -34 L-250 -120 H-210 L-140 -34" ${LINE}/>
    <path d="M200 -10 H250" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/></g>
    <path d="M-290 240 C-120 200 60 260 290 180" ${THIN} stroke-dasharray="10 14"/>${DOT(290, 180, 14)}`,
  car: () => `
    <path d="M-290 80 V10 C-290 -20 -260 -40 -220 -45 L-150 -150 C-130 -175 -110 -180 -80 -180 H90 C120 -180 140 -170 160 -145 L230 -45 C270 -40 290 -20 290 10 V80 Z" ${PANEL}/>
    <path d="M-120 -140 H-10 V-50 H-180 Z M20 -140 H110 L170 -50 H20 Z" ${THIN}/>
    <circle cx="-170" cy="90" r="62" fill="${C.ink}" fill-opacity="0.5" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="6"/><circle cx="170" cy="90" r="62" fill="${C.ink}" fill-opacity="0.5" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="6"/>
    ${DOT(-170, 90, 18)}${DOT(170, 90, 18)}<rect x="250" y="-20" width="40" height="22" rx="6" ${ACC}/>`,
  route: () => `
    <path d="M-250 200 C-250 50 -50 120 -40 0 C-30 -120 220 -60 230 -210" ${LINE} stroke-dasharray="2 22" stroke-width="10"/>
    <path d="M-250 140 C-285 140 -300 110 -300 85 C-300 40 -250 0 -250 0 C-250 0 -200 40 -200 85 C-200 110 -215 140 -250 140 Z" ${ACC} transform="translate(0 -10)"/>
    <path d="M230 -270 C195 -270 180 -300 180 -325 C180 -370 230 -410 230 -410 C230 -410 280 -370 280 -325 C280 -300 265 -270 230 -270 Z" ${PANEL} transform="translate(0 130)"/>
    <g transform="translate(-20 -30)"><path d="M-80 -60 L0 -100 L80 -60 V40 L0 80 L-80 40 Z M-80 -60 L0 -20 L80 -60 M0 -20 V80" ${PANEL}/></g>`,
  house: () => `
    <path d="M-250 -20 L0 -240 L250 -20" ${LINE} stroke-width="8"/>
    <path d="M-200 -60 V230 H200 V-60" ${PANEL}/>
    <rect x="-50" y="90" width="100" height="140" rx="8" ${ACC} fill-opacity="0.9"/>
    <rect x="-160" y="-10" width="80" height="80" rx="8" ${THIN}/><rect x="80" y="-10" width="80" height="80" rx="8" ${THIN}/>
    <path d="M140 -170 V-100" ${LINE}/><path d="M-300 230 H300" ${THIN}/>`,
  scale: () => `
    <path d="M0 -230 V200 M-140 210 H140 M-230 -150 H230" ${LINE} stroke-width="7"/>
    ${DOT(0, -240, 18)}
    <path d="M-230 -150 L-300 40 M-230 -150 L-160 40 M230 -150 L160 10 M230 -150 L300 10" ${THIN}/>
    <path d="M-310 40 C-300 110 -160 110 -150 40 Z" ${PANEL}/><path d="M150 10 C160 80 300 80 310 10 Z" ${ACC} fill-opacity="0.9"/>`,
  leaf: () => `
    <path d="M-220 220 C-260 -60 -40 -260 260 -240 C280 60 60 260 -220 220 Z" ${PANEL}/>
    <path d="M-220 220 C-60 60 60 -60 200 -180" ${LINE}/>
    <path d="M-120 110 L-40 -20 M-60 60 L60 40 M10 -10 L60 -120 M80 -60 L160 -50" ${THIN}/>
    <circle cx="200" cy="170" r="70" fill="${C.accent}" fill-opacity="0.9"/>`,
  gear: () => {
    const gear = (x, y, r, teeth, hot) => {
      let d = ''
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2
        const w = Math.PI / teeth / 1.6
        const pts = [[r, a - w], [r * 1.22, a - w * 0.6], [r * 1.22, a + w * 0.6], [r, a + w]]
        d += pts.map(([rr, aa], j) => `${i === 0 && j === 0 ? 'M' : 'L'}${r1(x + rr * Math.cos(aa))} ${r1(y + rr * Math.sin(aa))}`).join(' ') + ' '
      }
      return `<path d="${d}Z" ${hot ? `${ACC} fill-opacity="0.9"` : PANEL}/><circle cx="${x}" cy="${y}" r="${r * 0.38}" fill="${C.ink}" fill-opacity="0.45" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="5"/>`
    }
    return gear(-80, 40, 150, 12, false) + gear(160, -150, 85, 9, true) + gear(190, 170, 60, 8, false)
  },
  ball: () => {
    let seams = ''
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2
      seams += `<path d="M${r1(70 * Math.cos(a))} ${r1(70 * Math.sin(a))} L${r1(220 * Math.cos(a))} ${r1(220 * Math.sin(a))}" ${THIN} stroke-width="5"/>`
    }
    return `<circle r="220" ${PANEL}/>${seams}<path d="M0 -75 L71 -23 L44 61 L-44 61 L-71 -23 Z" ${ACC}/><path d="M-300 260 H300" ${THIN}/><ellipse cy="262" rx="160" ry="14" fill="${C.ink}" fill-opacity="0.35"/>`
  },
  ticket: () => `
    <g transform="rotate(-12)"><path d="M-280 -130 H280 V-40 C240 -40 240 40 280 40 V130 H-280 V40 C-240 40 -240 -40 -280 -40 Z" ${PANEL}/>
    <path d="M110 -130 V130" ${THIN} stroke-dasharray="10 12"/><path d="M-130 -60 L-40 0 L-130 60 Z" ${ACC}/>
    <path d="M160 -50 H230 M160 0 H210 M160 50 H230" ${THIN}/></g>
    <path d="M-200 -250 l12 30 l32 2 l-25 20 l9 31 l-28 -18 l-28 18 l9 -31 l-25 -20 l32 -2 Z" ${ACC} fill-opacity="0.85"/>`,
  chat: () => `
    <path d="M-280 -200 H90 C120 -200 140 -180 140 -150 V20 C140 50 120 70 90 70 H-120 L-200 140 V70 H-280 C-310 70 -330 50 -330 20 V-150 C-330 -180 -310 -200 -280 -200 Z" ${PANEL} transform="translate(40 0)"/>
    <path d="M-220 -120 H100 M-220 -60 H40 M-220 0 H70" ${THIN} transform="translate(40 0)"/>
    <path d="M30 0 H270 C295 0 310 15 310 40 V170 C310 195 295 210 270 210 H250 V270 L190 210 H30 C5 210 -10 195 -10 170 V40 C-10 15 5 0 30 0 Z" ${ACC} fill-opacity="0.92"/>
    <circle cx="80" cy="105" r="14" fill="${C.paper}"/><circle cx="150" cy="105" r="14" fill="${C.paper}"/><circle cx="220" cy="105" r="14" fill="${C.paper}"/>`,
  people: () => {
    const person = (x, y, s, hot) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-90" r="58" ${hot ? ACC : PANEL}/><path d="M-110 120 C-110 20 -60 -10 0 -10 C60 -10 110 20 110 120 Z" ${hot ? `${ACC} fill-opacity="0.85"` : PANEL}/></g>`
    return person(-190, 60, 0.75, false) + person(190, 60, 0.75, false) + person(0, 20, 1.05, true) + `<path d="M-300 200 H300" ${THIN}/>`
  },
  shield: () => `
    <path d="M0 -260 L220 -180 V-20 C220 130 120 220 0 270 C-120 220 -220 130 -220 -20 V-180 Z" ${PANEL}/>
    <path d="M0 -200 L160 -140 V-20 C160 90 90 160 0 200 Z" fill="${C.accent}" fill-opacity="0.85"/>
    <path d="M-90 10 L-20 80 L110 -60" fill="none" stroke="${C.paper}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,
  chip: () => {
    let pins = ''
    for (let i = -2; i <= 2; i++) pins += `<path d="M${i * 60} -170 V-250 M${i * 60} 170 V250 M-170 ${i * 60} H-250 M170 ${i * 60} H250" ${THIN} stroke-width="6"/>${DOT(i * 60, -258, 8)}${DOT(258, i * 60, 8)}`
    return `${pins}<rect x="-170" y="-170" width="340" height="340" rx="30" ${PANEL}/><rect x="-90" y="-90" width="180" height="180" rx="18" ${ACC} fill-opacity="0.9"/><path d="M-40 -40 H40 V40 H-40 Z" ${LINE}/>`
  },
  vr: () => `
    <path d="M-280 -90 C-280 -130 -250 -150 -210 -150 H210 C250 -150 280 -130 280 -90 V90 C280 130 250 150 210 150 H80 L40 80 C25 55 -25 55 -40 80 L-80 150 H-210 C-250 150 -280 130 -280 90 Z" ${PANEL}/>
    <ellipse cx="-130" cy="0" rx="90" ry="70" ${ACC} fill-opacity="0.9"/><ellipse cx="130" cy="0" rx="90" ry="70" fill="${C.ink}" fill-opacity="0.4" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="5"/>
    <path d="M-280 -40 H-320 M280 -40 H320" ${LINE} stroke-width="12"/>
    <path d="M-200 -230 Q0 -300 200 -230" ${THIN}/>`,
  doc: () => `
    <rect x="-150" y="-230" width="300" height="400" rx="20" ${THIN} transform="rotate(-10) translate(-60 20)"/>
    <path d="M-170 -250 H90 L170 -170 V230 H-170 Z" ${PANEL}/><path d="M90 -250 V-170 H170" ${LINE}/>
    <rect x="-120" y="-190" width="160" height="22" rx="8" ${ACC}/>
    <path d="M-120 -120 H120 M-120 -70 H120 M-120 -20 H80 M-120 30 H120 M-120 80 H40" ${THIN}/>
    ${DOT(100, 160, 30)}`,
  pin: () => `
    <ellipse cy="230" rx="260" ry="60" ${THIN}/><ellipse cy="230" rx="150" ry="34" ${THIN}/>
    <path d="M0 220 C-40 150 -170 40 -170 -70 C-170 -170 -90 -250 0 -250 C90 -250 170 -170 170 -70 C170 40 40 150 0 220 Z" ${PANEL}/>
    <circle cy="-70" r="70" ${ACC}/>`,
  heart: () => `
    <path d="M0 210 C-80 140 -280 20 -280 -100 C-280 -190 -200 -240 -140 -240 C-80 -240 -30 -200 0 -150 C30 -200 80 -240 140 -240 C200 -240 280 -190 280 -100 C280 20 80 140 0 210 Z" ${PANEL}/>
    <circle cx="-50" cy="-60" r="70" fill="none" stroke="${C.accent}" stroke-width="12"/><circle cx="50" cy="-60" r="70" fill="none" stroke="${C.paper}" stroke-opacity="0.85" stroke-width="12"/>`,
  rocket: () => `
    <g transform="rotate(40)"><path d="M0 -270 C90 -180 100 -60 80 80 H-80 C-100 -60 -90 -180 0 -270 Z" ${PANEL}/>
    <circle cy="-110" r="40" ${ACC}/><path d="M-80 20 L-150 120 L-70 110 M80 20 L150 120 L70 110" ${LINE}/>
    <path d="M-40 110 Q0 260 40 110" fill="${C.accent}" fill-opacity="0.9"/></g>
    <circle cx="-240" cy="-200" r="6" fill="${C.paper}"/><circle cx="240" cy="-240" r="5" fill="${C.paper}"/><circle cx="-260" cy="180" r="4" fill="${C.paper}"/>`,
}

/* Keyword → motif, most specific first. Matched against slug, title, category and summary. */
const RULES = [
  ['vr', /\b(vr|ar|virtual reality|augmented|mixed reality|metaverse|xr|visionos)\b/],
  ['chain', /blockchain|nft|crypto|web3|defi|token|smart.contract|\bdao\b|dapp|ethereum|solana|wallet|bitcoin|stablecoin|exchange|decentrali|\bico\b|\bido\b|\bsto\b|mining/],
  ['controller', /game|gaming|unity|unreal|esport|play.?to.?earn|casino|slot|poker|ludo|puzzle/],
  ['ai', /\bai\b|\bml\b|artificial|machine.learning|chatbot|gpt|llm|generative|language.model|data.science|computer.vision|\bnlp\b|neural|deep.learning|predictive|copilot|\bagents?\b/],
  ['shield', /security|cyber|penetration|compliance|gdpr|protect/],
  ['chip', /\biot\b|embedded|hardware|firmware|wearable|smart.home/],
  ['cloud', /cloud|devops|aws|azure|serverless|migration|kubernetes|infrastructure|hosting|saas/],
  ['cart', /ecommerce|e-commerce|commerce|shop|retail|marketplace|magento|woocommerce|store|grocery/],
  ['health', /health|medical|hospital\b|clinic|telemedicine|pharma|doctor|patient|dental|wellness|\bcare\b/],
  ['chart', /fintech|finance|financial|bank|trading|invest|insurance|payment|accounting|stock|loan|analytics|dashboard|data.analytics|business.intelligence/],
  ['cap', /education|school|e-?learning|\blms\b|university|course|tutor|edtech|student/],
  ['plane', /airport|aviation|airline|travel|tourism|flight/],
  ['car', /automotive|\bcar\b|vehicle|ride|taxi|parking|motor|dealership/],
  ['route', /logistic|supply.chain|shipping|fleet|courier|delivery|transport|warehouse|on-demand|uber|goobr/],
  ['house', /real.estate|property|construction|home.services|mortgage/],
  ['bowl', /food|restaurant|hospitality|hotel|recipe|kitchen|catering|dining/],
  ['ball', /sport|fantasy|football|soccer|cricket|fitness|gym|workout/],
  ['ticket', /event|entertainment|media|streaming|music|video|movie|party|ticket|ott|podcast|news.app/],
  ['heart', /wedding|dating|wedisphere|matrimonial|family|kids|charity|non.?profit/],
  ['leaf', /agri|farm|energy|oil|gas|solar|sustainab|green|environment|utility/],
  ['scale', /legal|\blaw\b|terms|privacy|policy|cookie|government|public.sector|disclaimer/],
  ['chat', /social|chat|messag|community|contact|support|consult|forum|testimonial/],
  ['people', /about|team|career|\bhr\b|staff|dedicated|outsourc|hire|partner|leadership|culture|augmentation|clients/],
  ['doc', /blog|news|resource|guide|whitepaper|sitemap|faq|press|documentation|portfolio|manifesto|work/],
  ['pin', /location|map|office|geo/],
  ['browser', /web|website|frontend|front-end|backend|full.?stack|wordpress|cms|portal|php|laravel|node|javascript|react(?!.native)|angular|vue|python|java|\.net/],
  ['phone', /\bapp\b|apps|mobile|ios|android|flutter|react.native|kotlin|swift|xamarin|ionic|pwa|wearable/],
  ['pen', /design|ui|ux|brand|art|3d|animation|illustrat|motion|creative|prototype|mvp|product/],
  ['rocket', /startup|launch|growth|marketing|seo|digital.transformation|strategy|innovation/],
  ['gear', /software|enterprise|erp|crm|automation|qa|testing|integration|api|maintenance|manufacturing|engineering|process|custom|development/],
]
const norm = (text) => text.toLowerCase().replace(/[-_/]/g, ' ')
const match = (text) => RULES.find(([, re]) => re.test(norm(text)))?.[0]
/** The page's own slug and title decide first; its category and summary only when they say nothing. */
const motifFor = (route) => match(`${route.slug} ${route.label}`) ?? match(route.keywords) ?? 'cubes'

/* ---------- scene ---------- */
/**
 * A backdrop scene: tone gradient, glows, grid and rings, motif at (mx, my).
 * w/h: canvas, scale: motif scale, focus / vfocus: 0..1 position of the motif,
 * alpha: motif opacity (page heroes keep it soft so the copy on top stays readable),
 * (On phones ServiceHero crops the motif out of view: --bd-position in ServiceHero.module.css.)
 */
function scene({ w, h, toneName, seed, motif, focus = 0.72, vfocus = 0.52, scale = 1, alpha = 1, title, kicker }) {
  const t = tone(toneName)
  const rand = rng(seed)
  const mx = Math.round(w * focus)
  const my = Math.round(h * vfocus)
  const id = `v${seed.toString(36)}`
  const rot = Math.round(rand() * 24 - 12)
  const step = Math.round(Math.min(w, h) / 9)
  let grid = ''
  for (let x = step - ((seed >> 3) % step); x < w; x += step) grid += `M${x} 0V${h}`
  for (let y = step - ((seed >> 5) % step); y < h; y += step) grid += `M0 ${y}H${w}`
  const sparks = Array.from({ length: 7 }, () => `<rect x="${Math.round(w * (0.45 + rand() * 0.52))}" y="${Math.round(h * (0.08 + rand() * 0.84))}" width="10" height="10" fill="${rand() > 0.5 ? C.accent : C.sand}" fill-opacity="${r1(0.35 + rand() * 0.5)}"/>`).join('')
  const s = scale * (Math.min(w, h) / 900)
  const text = title
    ? `<g font-family="${esc(FONT)}" fill="${C.paper}">
        <rect x="72" y="${h - 250}" width="12" height="12" fill="${C.accent}"/>
        <text x="96" y="${h - 238}" font-size="24" letter-spacing="2" fill-opacity="0.75">${esc(kicker.toUpperCase())}</text>
        <text x="72" y="${h - 150}" font-size="72" font-weight="600" letter-spacing="-1.5">${esc(title)}</text>
        <text x="72" y="${h - 84}" font-size="30" fill-opacity="0.7">${esc(brand.domain)}</text>
      </g>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.c}"/><stop offset="0.55" stop-color="${t.b}"/><stop offset="1" stop-color="${t.a}"/></linearGradient>
    <radialGradient id="${id}g1" cx="${focus}" cy="${vfocus}" r="0.5"><stop offset="0" stop-color="${t.g1}"/><stop offset="1" stop-color="${t.g1}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}g2" cx="${r1(0.55 + rand() * 0.4)}" cy="${r1(0.7 + rand() * 0.3)}" r="0.45"><stop offset="0" stop-color="${t.g2}"/><stop offset="1" stop-color="${t.g2}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}g3" cx="${r1(0.6 + rand() * 0.35)}" cy="${r1(rand() * 0.25)}" r="0.4"><stop offset="0" stop-color="${t.g3}"/><stop offset="1" stop-color="${t.g3}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.ink}" stop-opacity="0.7"/><stop offset="0.5" stop-color="${C.ink}" stop-opacity="0.15"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#${id}b)"/>
  <rect width="${w}" height="${h}" fill="url(#${id}g1)" opacity="0.55"/>
  <rect width="${w}" height="${h}" fill="url(#${id}g2)" opacity="0.6"/>
  <rect width="${w}" height="${h}" fill="url(#${id}g3)" opacity="0.6"/>
  <path d="${grid}" stroke="${C.paper}" stroke-opacity="0.05" stroke-width="1"/>
  <g transform="translate(${mx} ${my})" fill="none" stroke="${C.paper}">
    <circle r="${Math.round(330 * s)}" stroke-opacity="0.12" stroke-width="2"/>
    <circle r="${Math.round(420 * s)}" stroke-opacity="0.08" stroke-width="2" stroke-dasharray="4 14" transform="rotate(${rot * 3})"/>
    <path d="M${Math.round(-330 * s)} 0 H${Math.round(-470 * s)}" stroke="${C.accent}" stroke-width="3"/>
  </g>
  ${sparks}
  <g transform="translate(${mx} ${my}) rotate(${rot / 3}) scale(${r1(s * 100) / 100})" opacity="${alpha}">${MOTIFS[motif]()}</g>
  <rect width="${w}" height="${h}" fill="url(#${id}f)"/>
  ${text}
</svg>
`
}

/* ---------- home slots (src/content/media.js) ---------- */
/** Monogram for testimonial avatars: initials, never a fake face. */
function monogram({ w, h, toneName, initials, seed }) {
  const t = tone(toneName)
  const id = `m${seed.toString(36)}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.c}"/></linearGradient>
  <radialGradient id="${id}g" cx="0.75" cy="0.2" r="0.7"><stop offset="0" stop-color="${t.g1}"/><stop offset="1" stop-color="${t.g1}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#${id})"/><rect width="${w}" height="${h}" fill="url(#${id}g)" opacity="0.6"/>
  <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="${esc(FONT)}" font-size="${Math.round(Math.min(w, h) * 0.36)}" font-weight="600" fill="${C.paper}" letter-spacing="-1">${esc(initials)}</text>
  <rect x="${Math.round(w * 0.12)}" y="${Math.round(h * 0.12)}" width="${Math.round(w * 0.06)}" height="${Math.round(w * 0.06)}" fill="${C.accent}"/>
</svg>
`
}
const initialsOf = (name) => name.split(/\s+/).filter((p) => /^[A-Z]/.test(p) && p.length > 2).map((p) => p[0]).slice(0, 2).join('') || 'C'

const HOME = [
  // full-bleed backdrops
  // Home hero: tagline, services list and the full-width wordmark fill the lower two thirds, so the motif sits small in the upper right.
  { slot: 'heroBackground', w: 1600, h: 900, tone: 'night', motif: 'cubes', focus: 0.8, vfocus: 0.25, scale: 0.45, alpha: 0.8 },
  { slot: 'case1', w: 1600, h: 900, tone: 'ember', motif: 'route' },
  { slot: 'case2', w: 1600, h: 900, tone: 'ocean', motif: 'plane' },
  { slot: 'case3', w: 1600, h: 900, tone: 'plum', motif: 'ticket' },
  { slot: 'case4', w: 1600, h: 900, tone: 'night', motif: 'controller' },
  { slot: 'case5', w: 1600, h: 900, tone: 'forest', motif: 'heart' },
  { slot: 'studioGames', w: 1600, h: 900, tone: 'plum', motif: 'controller', focus: 0.5 },
  { slot: 'studioAI', w: 1600, h: 900, tone: 'night', motif: 'ai', focus: 0.5 },
  { slot: 'studioApps', w: 1600, h: 900, tone: 'ocean', motif: 'phone', focus: 0.5 },
  // framed
  { slot: 'navAvatar', w: 400, h: 400, tone: 'ember', motif: 'cubes', focus: 0.5, scale: 1.3 },
  { slot: 'aboutImage', w: 672, h: 792, tone: 'ember', motif: 'people', focus: 0.5, scale: 1.2 },
  { slot: 'contactAvatar', w: 440, h: 528, tone: 'night', motif: 'chat', focus: 0.5, scale: 1.25 },
  { slot: 'consultImage', w: 450, h: 597, tone: 'ocean', motif: 'chat', focus: 0.5, scale: 1.2 },
  { slot: 'industry1', w: 600, h: 600, tone: 'night', motif: 'car', focus: 0.5, scale: 1.25 },
  { slot: 'industry2', w: 600, h: 600, tone: 'ocean', motif: 'chart', focus: 0.5, scale: 1.25 },
  { slot: 'industry3', w: 600, h: 600, tone: 'ember', motif: 'house', focus: 0.5, scale: 1.25 },
  { slot: 'industry4', w: 600, h: 600, tone: 'plum', motif: 'bowl', focus: 0.5, scale: 1.25 },
  { slot: 'industry5', w: 600, h: 600, tone: 'forest', motif: 'cap', focus: 0.5, scale: 1.25 },
  { slot: 'industry6', w: 600, h: 600, tone: 'ocean', motif: 'health', focus: 0.5, scale: 1.25 },
]
const AVATARS = [
  { slot: 'avatar1', w: 280, h: 340, tone: 'ember' },
  { slot: 'avatar2', w: 280, h: 340, tone: 'ocean' },
  { slot: 'avatar3', w: 280, h: 340, tone: 'plum' },
  { slot: 'avatar4', w: 300, h: 300, tone: 'forest' },
]

/* ---------- share images ---------- */
const OG = [
  { name: 'default', title: 'Software, Apps & Games', kicker: brand.name, tone: 'night', motif: 'cubes' },
  { name: 'services', title: 'Development Services', kicker: `${brand.name} · Services`, tone: 'ember', motif: 'gear' },
  { name: 'industries', title: 'Industry Solutions', kicker: `${brand.name} · Industries`, tone: 'ocean', motif: 'chart' },
  { name: 'solutions', title: 'Ready-to-Launch Solutions', kicker: `${brand.name} · Solutions`, tone: 'plum', motif: 'rocket' },
  { name: 'work', title: 'Case Studies', kicker: `${brand.name} · Work`, tone: 'forest', motif: 'doc' },
  { name: 'company', title: `About ${brand.name}`, kicker: `${brand.name} · Company`, tone: 'ember', motif: 'people' },
]

/* ---------- run ---------- */
const OUT = path.join(ROOT, 'public/media')
/* Motifs override shared styles (e.g. `${LINE} stroke-width="8"`): keep the last value of an attribute so the XML stays valid. */
const dedupe = (svg) =>
  svg.replace(/<([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")+)\s*(\/?)>/g, (_, tag, attrs, close) => {
    const map = new Map()
    for (const [, k, v] of attrs.matchAll(/([\w:-]+)="([^"]*)"/g)) {
      map.delete(k)
      map.set(k, v)
    }
    return `<${tag}${[...map].map(([k, v]) => ` ${k}="${v}"`).join('')}${close ? '/' : ''}>`
  })
const write = (rel, svg) => {
  const file = path.join(OUT, rel)
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, dedupe(svg).replace(/\n\s*\n/g, '\n'))
}

export function generate({ quiet = false } = {}) {
  rmSync(path.join(OUT, 'visuals'), { recursive: true, force: true })
  const routes = getRoutes().filter((r) => r.group !== 'home')
  const used = {}
  for (const r of routes) {
    const motif = r.group === 'index' ? { services: 'gear', industries: 'chart', solutions: 'rocket', work: 'doc' }[r.slug] : motifFor(r)
    used[motif] = (used[motif] ?? 0) + 1
    const toneName = TONE_NAMES.includes(r.tone) ? r.tone : 'ember'
    // Page heroes: title bottom-left, intro + CTA on the right, so the motif sits in the open space between them, above the copy.
    write(`visuals/${r.group}/${r.slug}.svg`, scene({ w: 1600, h: 900, toneName, seed: hash(r.path), motif, focus: 0.61, vfocus: 0.34, scale: 0.6, alpha: 0.75 }))
  }
  for (const s of HOME) write(`home/${s.slot}.svg`, scene({ w: s.w, h: s.h, toneName: s.tone, seed: hash(s.slot), motif: s.motif, focus: s.focus, vfocus: s.vfocus, scale: s.scale, alpha: s.alpha }))
  const mediaSrc = readFileSync(path.join(ROOT, 'src/content/media.js'), 'utf8')
  for (const a of AVATARS) {
    const name = mediaSrc.match(new RegExp(`${a.slot}:\\s*\\{[^}]*alt:\\s*'([^']+)'`))?.[1] ?? brand.name
    write(`home/${a.slot}.svg`, monogram({ w: a.w, h: a.h, toneName: a.tone, initials: initialsOf(name), seed: hash(a.slot) }))
  }
  for (const o of OG) write(`og/${o.name}.svg`, scene({ w: 1200, h: 630, toneName: o.tone, seed: hash(o.name), motif: o.motif, focus: 0.76, scale: 1.05, title: o.title, kicker: o.kicker }))
  if (!quiet) {
    console.log(`visuals: ${routes.length} page visuals, ${HOME.length + AVATARS.length} home slots, ${OG.length} share images`)
    console.log('motifs:', Object.entries(used).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '))
  }
  return routes.length
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('visuals.mjs')) generate()
