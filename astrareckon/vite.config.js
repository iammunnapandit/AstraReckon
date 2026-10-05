import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// One HTML file per page, so every page is a real static page (/about/, /services/, ...) that
// works on any host without rewrite rules. Each file sets data-page on #root; main.jsx renders it.
const pages = ['about', 'services', 'how-we-work', 'solutions']

// Dev server: /about → /about/, as static hosts do
const trailingSlash = {
  name: 'page-trailing-slash',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query = ''] = req.url.split('?')
      if (pages.includes(path.slice(1))) {
        res.writeHead(301, { Location: `${path}/${query && `?${query}`}` })
        res.end()
        return
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), trailingSlash],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ...Object.fromEntries(pages.map((p) => [p, resolve(import.meta.dirname, p, 'index.html')])),
      },
    },
  },
})
