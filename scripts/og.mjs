/**
 * Renders the share images public/media/og/<name>.svg → <name>.jpg (1200×630)
 * with a local headless Chrome or Edge. Social networks do not show SVG, so
 * og:image points at the JPEG. Run after `npm run visuals`:  npm run og
 * Set CHROME_PATH if the browser is not in a standard location.
 */
import { existsSync, readdirSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { ROOT } from './routes.mjs'

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const browser = CANDIDATES.find((p) => existsSync(p))
if (!browser) {
  console.error('og: no Chrome/Edge found, set CHROME_PATH')
  process.exit(1)
}

const dir = path.join(ROOT, 'public/media/og')
for (const file of readdirSync(dir).filter((f) => f.endsWith('.svg'))) {
  const out = path.join(dir, file.replace(/\.svg$/, '.jpg'))
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${out}`, pathToFileURL(path.join(dir, file)).href], { stdio: 'ignore' })
  console.log(`og: ${path.basename(out)} ${Math.round(statSync(out).size / 1024)} KB`)
}
