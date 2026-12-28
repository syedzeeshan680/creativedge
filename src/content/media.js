import photos from 'virtual:home-photos'

/**
 * MEDIA SLOTS: every image on the home page is a named slot.
 *
 * Photos: drop a file named after the slot into /public/media/home/
 * (heroBackground.webp, case1.jpg, industry3.png …: .avif .webp .jpg .jpeg .png)
 * and it is used automatically (vite.config.js → virtual:home-photos). Until
 * then the slot shows its generated, content-matched SVG (npm run visuals).
 * Sizes, crops and prompts for every slot: HOME-IMAGES.md.
 * `src: null` shows the plain token placeholder. `ratio` keeps the frame size stable.
 *
 * Optional fields:
 *   type     : 'image' | 'video' (backdrops only)
 *   position : object-position for cropping (e.g. 'center top')
 *   tone     : placeholder colour: 'warm' | 'cool' | 'accent' | 'neutral'
 */
const photo = (slot) => photos[slot] ?? `/media/home/${slot}.svg`

export const media = {
  // Full-bleed backdrops (hero, case studies, studios)
  heroBackground: { src: photo('heroBackground'), type: 'image', alt: '', position: 'center' },
  case1: { src: photo('case1'), alt: 'Hand holding a phone with a French bulldog grip', position: 'center' },
  case2: { src: photo('case2'), alt: 'Airport terminal lit up at night', position: 'center' },
  case3: { src: photo('case3'), alt: 'Phone filming a concert stage at night', position: 'center' },
  case4: { src: photo('case4'), alt: 'Gaming desk with a glowing monitor in a dark room', position: 'center' },
  case5: { src: photo('case5'), alt: 'Laptop draped in a wedding veil', position: 'center' },
  studioGames: { src: photo('studioGames'), alt: 'Game controller glowing in the dark', position: 'center' },
  studioAI: { src: photo('studioAI'), alt: 'Circuit board and glowing spheres in a dark space', position: 'center' },
  studioApps: { src: photo('studioApps'), alt: 'Smartphone home screen on a black keyboard', position: 'center' },

  // Framed images
  navAvatar: { src: photo('navAvatar'), alt: 'Abstract orange light trails on black', ratio: '1 / 1', tone: 'warm' },
  aboutImage: { src: photo('aboutImage'), alt: 'Three colleagues in a meeting, reviewing work on a laptop', ratio: '336 / 396', tone: 'cool', position: 'center top' },
  contactAvatar: { src: photo('contactAvatar'), alt: 'Dark desk setup with keyboard and headphones', ratio: '110 / 132', tone: 'warm' },
  consultImage: { src: photo('consultImage'), alt: 'Meeting around a laptop', ratio: '150 / 199', tone: 'warm' },

  avatar1: { src: photo('avatar1'), alt: 'Hamed Al Zadjal', ratio: '70 / 85', tone: 'warm' },
  avatar2: { src: photo('avatar2'), alt: 'Kimberly A. Dalius', ratio: '70 / 85', tone: 'cool' },
  avatar3: { src: photo('avatar3'), alt: 'Lauren Welsh', ratio: '70 / 85', tone: 'accent' },
  avatar4: { src: photo('avatar4'), alt: 'Creativedge client', ratio: '1 / 1', tone: 'neutral' },

  industry1: { src: photo('industry1'), alt: 'Car instrument cluster at night', ratio: '1 / 1', tone: 'neutral' },
  industry2: { src: photo('industry2'), alt: 'Trader checking market data on a phone', ratio: '1 / 1', tone: 'cool' },
  industry3: { src: photo('industry3'), alt: 'Architectural model of a modern building', ratio: '1 / 1', tone: 'warm' },
  industry4: { src: photo('industry4'), alt: 'Marble hotel reception desk', ratio: '1 / 1', tone: 'accent' },
  industry5: { src: photo('industry5'), alt: 'Student with headphones working on a laptop', ratio: '1 / 1', tone: 'cool' },
  industry6: { src: photo('industry6'), alt: 'Doctor showing a scan on a tablet', ratio: '1 / 1', tone: 'neutral' },
}

/**
 * INNER-PAGE HERO VISUALS: every service, industry, solution, case study,
 * company and index page has a generated SVG that matches its topic, at
 * /media/visuals/<group>/<slug>.svg (made by `npm run visuals`, colours from
 * tokens.css). To use a photo or render instead, add it here:
 *   'services/game-development': '/media/photos/game-studio.jpg'
 */
export const pageMedia = {}

/** group: services | industries | solutions | work | company | index */
export const pageVisual = (group, slug) => pageMedia[`${group}/${slug}`] ?? `/media/visuals/${group}/${slug}.svg`
