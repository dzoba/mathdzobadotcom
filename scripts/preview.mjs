#!/usr/bin/env node
// Serves dist/ locally the way GitHub Pages does: /path/ -> /path/index.html,
// unknown paths -> 404.html with a 404 status. No dependencies.
//
//   npm run preview            # http://localhost:4173
//   PORT=8080 npm run preview

import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const PORT = Number(process.env.PORT) || 4173

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
}

if (!fs.existsSync(DIST)) {
  console.error('dist/ does not exist yet. Run npm run build first.')
  process.exit(1)
}

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  let file = path.join(DIST, clean)
  if (!file.startsWith(DIST)) return null
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
  return fs.existsSync(file) ? file : null
}

http
  .createServer((req, res) => {
    // GitHub Pages redirects /offices to /offices/; do the same.
    const urlPath = req.url.split('?')[0]
    const dir = path.join(DIST, decodeURIComponent(urlPath))
    if (!urlPath.endsWith('/') && dir.startsWith(DIST) && fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
      res.writeHead(301, { Location: urlPath + '/' })
      return res.end()
    }
    const file = resolve(req.url)
    const status = file ? 200 : 404
    const body = file || path.join(DIST, '404.html')
    res.writeHead(status, { 'Content-Type': TYPES[path.extname(body)] || 'application/octet-stream' })
    fs.createReadStream(body).pipe(res)
  })
  .listen(PORT, () => console.log(`Serving dist/ at http://localhost:${PORT}`))
