# Creativedge.digital website

React 19 + Vite 8, no router library (see src/router/Router.jsx). Content lives in src/content/ (site.js and JSON pages); design tokens in src/styles/tokens.css. Read DESIGN-SYSTEM.md and HOME-IMAGES.md before design or image work.

## Working with the owner
- The owner writes in Roman Urdu / Hinglish. Reply in Roman Urdu, short and clear.
- The owner works only through GitHub (no local copy). After every change: `npm run lint` and `npm run build` must pass, then commit and **push to `main`** so the GitHub Pages preview updates: https://syedzeeshan680.github.io/creativedge/
- Testimonial quotes keep the name "Cubix" on purpose. The only contact shown is hello@creativedge.digital.

## Rules
- The preview runs under the sub-folder `/creativedge/` (`BASE_PATH` in .github/workflows/pages.yml). Any root path rendered as a link or image (`/services/x`, `/media/...`) must go through `withBase()` from src/utils/base.js. Content keeps plain root paths.
- Use tokens from tokens.css instead of hard-coded colours and sizes.
- Photos: free Unsplash images only, credited in HOME-IMAGES.md.
