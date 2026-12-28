const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12 5 5 9-10" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  ),
  star: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill="currentColor" />,
  /* Service icons (hero tiles) */
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4z" />
      <path d="M8 11.5v2M7 12.5h2M15.5 12h.01M17.5 13.5h.01" />
    </>
  ),
  sparkles: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />,
  cube: (
    <>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  chart: <path d="M5 20v-7M11 20V5M17 20v-10M3 20h18" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z" />,
}

/* Solid (filled) glyphs, used by the hero tiles. Cut-outs use evenodd. */
const solids = {
  code: <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4.7 5.3L6 12l3.7 3.7 1.1-1.1L8.2 12l2.6-2.6zm4.6 0l-1.1 1.1 2.6 2.6-2.6 2.6 1.1 1.1L18 12z" />,
  mobile: <path d="M8 2h8a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm2.5 16a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5z" />,
  gamepad: (
    <path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3.1a2.8 2.8 0 0 1-4.8 1.4L14.6 16H9.4l-1.9 1.5a2.8 2.8 0 0 1-4.8-1.4L2.1 13A5 5 0 0 1 7 7zm0 3v1.5H5.5V13H7v1.5h1.5V13H10v-1.5H8.5V10zm9.5.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
  ),
  sparkles: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />,
  cube: (
    <>
      <path d="M12 2.5 20.5 7 12 11.5 3.5 7z" />
      <path d="M3.5 8.3 11.3 12.6v8.9L3.5 17.2z" opacity="0.75" />
      <path d="M20.5 8.3 12.7 12.6v8.9l7.8-4.3z" opacity="0.55" />
    </>
  ),
  cloud: <path d="M7 19a5 5 0 0 1-.9-9.9A6.5 6.5 0 0 1 18.4 8.6 4.8 4.8 0 0 1 17.5 19z" />,
  chart: <path d="M4 13h3v7H4zm6.5-8h3v15h-3zM17 9h3v11h-3z" />,
}

/** Inline icons: stroke by default; `solid` uses the filled glyph when one exists. */
export default function Icon({ name, size = 18, strokeWidth = 1.75, solid = false, className }) {
  if (solid && solids[name]) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        {solids[name]}
      </svg>
    )
  }
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
