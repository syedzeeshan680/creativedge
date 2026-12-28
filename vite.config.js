import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Home page photos: any raster file in public/media/home named after a media
 * slot (heroBackground.webp, case1.jpg, industry3.png …) replaces that slot's
 * generated SVG automatically (see src/content/media.js). Preference when
 * several formats exist: avif > webp > jpg > jpeg > png. In dev, adding or
 * removing a file reloads the page.
 */
const PHOTO_DIR = 'public/media/home'
const FORMATS = ['.avif', '.webp', '.jpg', '.jpeg', '.png']

function homePhotos() {
  const id = 'virtual:home-photos'
  const resolved = '\0' + id
  let dir = ''

  const list = () => {
    const best = {}
    if (!existsSync(dir)) return {}
    for (const file of readdirSync(dir)) {
      const ext = path.extname(file).toLowerCase()
      const rank = FORMATS.indexOf(ext)
      if (rank < 0) continue
      const slot = path.basename(file, path.extname(file))
      if (!best[slot] || rank < best[slot].rank) best[slot] = { rank, src: `/media/home/${file}` }
    }
    return Object.fromEntries(Object.entries(best).map(([slot, v]) => [slot, v.src]))
  }

  return {
    name: 'home-photos',
    configResolved(config) {
      dir = path.resolve(config.root, PHOTO_DIR)
    },
    resolveId(source) {
      if (source === id) return resolved
    },
    load(moduleId) {
      if (moduleId === resolved) return `export default ${JSON.stringify(list())}`
    },
    configureServer(server) {
      server.watcher.add(dir)
      const onChange = (file) => {
        if (path.resolve(path.dirname(file)).toLowerCase() !== dir.toLowerCase()) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
    },
  }
}

// https://vite.dev/config/
// BASE_PATH=/creativedge/ builds for a sub-folder host such as GitHub Pages; default is the domain root.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), homePhotos()],
})
