# Design system: where to change what

| I want to change… | Edit this |
|---|---|
| Colours (palette, accent, dark/light themes) | `src/styles/tokens.css`: sections 1–2 and "Semantic themes" |
| Font family | `index.html` Google Fonts link **and** `--font-*` in `tokens.css` |
| Font sizes / line-height / letter-spacing | `tokens.css` sections 5–7 (`--fs-*`, `--lh-*`, `--ls-*`) |
| Section padding / container width / gutters | `tokens.css` section 9 (`--section-pad-y`, `--container-max`, …) |
| Corner radius, borders, shadows | `tokens.css` sections 10–11 |
| Animation speed / easing / distance | `tokens.css` section 12 (`--motion-*`) |
| Hero size, wordmark, intro zoom, grain | `tokens.css` section 13 (`--hero-*`) |
| Section titles, label square, card accent border, sticky offset | `tokens.css` section 15 |
| Placeholder background colours (ember, forest, ocean, night, plum) | `tokens.css` section 16 (`--tone-*`) |
| Reveal trigger point, counter speed, navbar hide | `src/config/motion.js` |
| Any text: case studies, services, FAQ, testimonials, offices | `src/content/site.js` (one export per section) |
| Menu items (Services, Industries, Solutions, Company…) | `nav` in `src/content/site.js`; `nav.inline` picks the desktop bar links |
| Images (home slots) | Save `public/media/home/<slot>.webp` (or .avif/.jpg/.png): it replaces that slot's generated SVG automatically (`homePhotos` in `vite.config.js`). Sizes and prompts per slot: `HOME-IMAGES.md` |
| Brand name, domain, email, phone, offices, social links | `brand`, `nav.socials`, `footer.offices`, `seo` in `site.js` (phone, offices and socials show only when filled in) |
| Home hero copy (badge, headline, lead, buttons) | `hero.badge` / `hero.title` / `hero.secondary` in `site.js`; sizes `--hero-title-*`, `--hero-lead-size`, `--hero-copy-max` in `tokens.css`. The copy block is marked `data-tiles-avoid`, so tile columns under it stop below it |
| Soft-rounded buttons (rim highlight + blue glow, lift on hover) | `SoftButton.jsx` (`primary` / `secondary`); tokens `--btn-*` in `tokens.css` section 15b. `BlockButton` and the navbar CTA use the same radius, shadows and lift |
| Home hero animated background (tile staircase, glow, icons, status card) | `HeroTiles.jsx` + `--hero-tile-*` tokens in `tokens.css`; icons and card text in `hero.tiles` (`site.js`); per-breakpoint start/step in `HeroTiles.module.css`. Icons stay above elements marked `data-tiles-avoid` |
| Giant wordmark size (hero + contact) | `--hero-wordmark-scale*` in `tokens.css` (font size = width × scale; the contact one sizes to its column) |
| Inner-page hero visual (service, industry, solution, case study, company, index) | Generated: `public/media/visuals/<group>/<slug>.svg`. To use a photo/render: add `'<group>/<slug>': '/media/…'` to `pageMedia` in `media.js` |
| Look of the generated visuals (motifs, which topic gets which motif) | `scripts/visuals.mjs` (`MOTIFS`, `RULES`); colours come from `tokens.css`. Run `npm run visuals` (also runs before every build) |
| Social share images (Open Graph / Twitter) | `OG` in `scripts/visuals.mjs` → `npm run visuals && npm run og` (needs local Chrome/Edge) → `public/media/og/<name>.jpg`; which page uses which: `seo.images` in `site.js` |
| Page title / meta description | `metaTitle` / `description` in the page's JSON (index pages: `servicesIndex`, `solutionsIndex`, `workIndex` in `site.js`, `industries/overview.json`); site defaults, Twitter handle, logo: `seo` in `site.js` |
| A page that duplicates another | `"canonical": "/services/<other>"` in its JSON: it stays reachable, search engines are sent to the other page, it leaves the sitemap |
| Site address for canonical / sitemap / social cards | `VITE_SITE_URL` in `.env` (see `.env.example`; default https://creativedge.digital) |
| Where the forms send leads | `VITE_LEAD_ENDPOINT` in `.env` (JSON POST, see `src/utils/leads.js`) |
| Hero CTA, proof figures, form reassurance lines | `cro` in `site.js` |
| Footer look (dark, staircase, big wordmark and its hover effect) | `tokens.css` section 15c (`--footer-*`), `src/components/layout/Footer.*`; links and text: `footer` in `site.js` |
| Home section order / add / remove | `src/pages/HomePage.jsx` |
| Routes (which URL shows which page) | `src/App.jsx` (`Routes`) |
| A service page's text (hero, cards, steps, FAQ…) | `src/content/services/pages/<slug>.json` |
| An industry page's text | `src/content/industries/pages/<slug>.json` (`/industries` index: `src/content/industries/overview.json`) |
| A solution page's text | `src/content/solutions/pages/<slug>.json` (`/solutions` hero text: `solutionsIndex` in `site.js`) |
| Add a solution page | Add it to `nav.solutions.items` in `site.js` (href `/solutions/<slug>`) **and** add `solutions/pages/<slug>.json` |
| Add an industry page | Add it to `nav.industries.items` in `site.js` (href `/industries/<slug>`) **and** add `industries/pages/<slug>.json` |
| Add a service page | Add it to a category in `nav.services` in `site.js` (`items` = featured cards in the menu, `more` = compact links; href `/services/<slug>`) **and** add `pages/<slug>.json` |
| A case study's text / the /work list | `src/content/work/pages/<slug>.json` + `src/content/work/projects.json` |
| Company pages (About, Process, Careers, Blog, News, Privacy…) | `src/content/company/pages/<slug>.json`; which pages exist = links in `nav.company`, the contact link and `footer.legal` in `site.js` (slug = last part of the path) |
| Own (vertical) solution pages | in `nav.solutions.items` with `group: 'vertical'` (listed separately on `/solutions`) |
| Look of a service-page block | `src/components/service/Blocks.jsx` + `Blocks.module.css` |
| Service hero / "Related services" | `src/components/service/ServiceHero.*`, `RelatedServices.*` |
| Where the hero visual is cropped per screen size (keeps the motif clear of the copy) | `--bd-position` on `.backdrop` in `ServiceHero.module.css` (any `Backdrop` reads it when no `position` prop is given) |
| Section label chosen per block (FAQ, Process…) | `labelFor()` in `src/components/service/blockUtils.js` |
| Placeholder colour per service category | `categoryTone` in `src/content/services/index.js` (industries and solutions take the five tones in turn: `tone()` in `src/content/collection.js`) |
| One section's layout | `src/components/sections/<Name>.jsx` + `<Name>.module.css` |

## Structure

```
src/
  styles/tokens.css        design tokens (single source of truth)
  styles/base.css          reset + .t-* typography classes + .container
  config/motion.js         JS animation settings
  content/site.js          all copy
  content/media.js         image slots (src, alt, aspect ratio, crop) + pageVisual()
  seo/                     meta.js (title, meta, Open Graph, canonical, JSON-LD, crawler HTML),
                           pages.js (SEO input per page kind), useSeo.js (applies it in the browser)
  utils/campaign.js        UTM / click-ID capture, paid landing mode, track() → dataLayer
  utils/leads.js           submitLead(): form → VITE_LEAD_ENDPOINT + generate_lead event
  content/services/        service-page registry (index.js) + one JSON per page
                           (pages/<slug>.json, loaded only when the page opens)
  content/collection.js    shared helper for a family of pages (industries, solutions)
  content/industries/      industry pages + overview.json (/industries)
  content/solutions/       solution pages
  content/work/            case studies (/work, /work/<slug>)
  content/company/         company, resources, contact and legal pages
  router/                  tiny router: Router.jsx (history + link clicks), useRouter()
  pages/                   HomePage, ServicesIndex (/services), ServicePage
                           (/services/<slug>), IndustriesIndex (/industries),
                           SolutionsIndex (/solutions), CollectionPage (one
                           industry, solution or case study page), WorkIndex
                           (/work), CompanyPage (/about, /careers, /blog…),
                           NotFound
  hooks/                   useInView, useCountUp, useLocalTime, useDialog,
                           useLazyContent (loads a page's JSON)
  context/                 Book-a-call modal provider + useBookCall()
  components/ui/           Kit (GridLines, SectionLabel, TwoTone, ArrowLink, Dots,
                           Stars), BlockButton, Backdrop, ScrollRevealText,
                           Accordion, Counter, Reveal, MediaFrame, Tag, Icon,
                           Button, Modal, BookCallModal
  components/layout/       Section, Navbar, MenuOverlay (mega menu)
  components/service/      ServiceHero, Blocks (all service-page block types),
                           RelatedServices, blockUtils
  components/sections/     Hero, LogoStrip, About, CompanyCard, CaseStudies,
                           Services, Studios, WhyUs, Testimonials,
                           Technologies, Compliance, Industries, Faq,
                           Contact (form)
```

```
scripts/
  routes.mjs     every route with its SEO input (read from the same content as the app)
  visuals.mjs    content-matched SVG visuals + share-image SVGs from the tokens
  og.mjs         share SVG → 1200×630 JPEG (headless Chrome/Edge)
  seo.mjs        public: sitemap.xml, robots.txt, llms.txt · dist: one prerendered HTML per route + 404.html
public/media/    visuals/ (page heroes), home/ (home slots), og/ (share images)
```

## Conventions

- Components use **semantic tokens** (`--color-bg`, `--color-text`, …), never raw hex.
- `<Section tone="light|dark|paper">` switches the theme; anything can also set `data-theme="dark"`.
- Breakpoints: mobile < 810px, tablet 810–1279px, desktop ≥ 1280px.
- Wrap anything in `<Reveal effect="up|fade|scale|mask" index={i}>` for a scroll entrance.
- `prefers-reduced-motion` turns all motion tokens to 0 and shows content instantly.
- Every `<Section>` draws the 4 hairline column lines (`lines={false}` to turn off).
- Titles: `<TwoTone parts={['Muted ', 'Strong.']} className="t-title" />`; labels: `<SectionLabel index="03">`.
- Buttons: `<BlockButton label suffix variant="dark|light|accent" />` or `<ArrowLink>`.
- Media slots with `src: null` show an animated placeholder (`Backdrop`) or a grid placeholder (`MediaFrame`).
- Links: write plain `<a href="/services/…">`; the router catches same-site clicks. `#id` links on an inner page go to `/#id` on the home page. External links (cubix.co) open normally.
- Service page JSON: `{ slug, source, label, metaTitle, description, blocks: [...] }`. Block types: `hero`, `cards`, `steps`, `stats`, `groups`, `tags`, `cases`, `quotes`, `pricing`, `faq`, `cta`, `text`, `doc` (long-form: `items: [{ title, text: [] }]`, legal pages), `links` (grid of `{ title, text, href }`, e.g. articles); optional `label` overrides the section label; each has `heading`, optional `text` (array of paragraphs) and `items`. Blocks alternate light/dark automatically; `cta` is always a dark band (only with text: a heading-only band would just repeat the site-wide Contact section).
- `npm run build` = `prebuild` (visuals, sitemap, robots, llms.txt) → `vite build` → `postbuild` (writes `dist/<route>/index.html` for every route, each with its own head and readable content, and `dist/404.html`). Static hosting serves those directly; configure the server to answer unknown paths with `404.html` (status 404).
- Both forms (`Contact.jsx`, `BookCallModal.jsx`) go through `submitLead()`: with `VITE_LEAD_ENDPOINT` set they POST the fields + page topic + campaign data; without it they only show the thank-you state.

## SEO, AI search, paid search and conversion

- **Every page** calls `useSeo(...)` with a builder from `src/seo/pages.js` (`homeSeo`, `indexSeo`, `contentSeo`). Never set `document.title` by hand. The build script uses the same builders, so the HTML without JS and the live page carry identical tags.
- **JSON-LD** (`@graph`): Organization + WebSite on every page; WebPage / CollectionPage / AboutPage / ContactPage; BreadcrumbList; Service (services, industries, solutions) or CreativeWork (case studies) or ItemList (index pages); FAQPage from any `faq` block.
- **AI answer engines**: section headings get stable ids (`#how-much-does-…`) so answers can be cited by anchor; the meta description is the page's direct one-line answer (`summaryOf`); `/llms.txt` lists every page with that summary; `robots.txt` allows all crawlers.
- **Titles must be unique**: `seo.mjs` stops the build on an empty or repeated title/description.
- **Paid landing mode**: `?lp=1` or `utm_medium=cpc|ppc|paid` hides the menu and section links in the navbar (logo, phone, Book a Call stay) for the rest of the visit; `?lp=0` turns it off. UTM tags and click IDs (gclid, gbraid, wbraid, msclkid, fbclid, li_fat_id) are kept for the session and sent with each lead.
- **Events** (`track()`, only when a tag manager has created `window.dataLayer`): `page_view`, `book_call_open`, `generate_lead`, `contact_click` (tel:/mailto:). No third-party script is bundled.
- **Conversion flow**: one primary action per hero (accent `Book a Free Call /Creativedge`, label + suffix kept to ~30 characters so it fits the last column; opens the modal with the page topic preselected), proof figures under it, the single site-wide Contact section at the end of every page. Do not add extra CTA bands or forms: a `cta` block without text is dropped on purpose.
