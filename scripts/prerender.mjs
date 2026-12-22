import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, routes, siteUrl, getMeta } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function write(path, file, meta) {
  const head = `<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}" />
<link rel="canonical" href="${siteUrl}${path}" />
<meta property="og:title" content="${esc(meta.title)}" />
<meta property="og:description" content="${esc(meta.description)}" />
<meta property="og:url" content="${siteUrl}${path}" />`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, template.replace('<!--head-->', head).replace('<!--app-->', render(path)))
}

for (const path of routes) {
  write(path, path === '/' ? 'dist/index.html' : `dist${path}.html`, getMeta(path))
}
write('/404', 'dist/404.html', { title: 'Page not found', description: 'Page not found' })

const urls = routes.map((p) => `<url><loc>${siteUrl}${p}</loc></url>`).join('')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)