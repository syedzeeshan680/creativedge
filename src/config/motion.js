/**
 * MOTION CONFIG (JS side).
 * CSS timings/easings live in src/styles/tokens.css (section 12).
 * These values control behaviour that JavaScript drives.
 */
export const motion = {
  // Scroll reveal: how much of an element must be visible before it animates in.
  reveal: {
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px',
    once: true, // false = animate again every time it re-enters the viewport
  },

  // Animated counters in the stats section.
  counter: {
    durationMs: 1600,
    // easeOutExpo
    easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  },

  // Navbar hides on scroll down, shows on scroll up.
  navbar: {
    hideOnScroll: true,
    offset: 120, // px scrolled before the hide behaviour kicks in
  },
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
