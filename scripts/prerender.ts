import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, posix } from 'node:path'
import { createServer } from 'vite'
import { briefings, checkedAt } from '../content/briefings'
import { posts } from '../content/research'
import { locales } from '../src/data/word'

const dist = 'dist'
const sourceTemplate = await readFile(join(dist, 'index.html'), 'utf8')
const template = sourceTemplate
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta name="description"[^>]*>\s*/i, '')
  .replace(/<meta name="robots"[^>]*>\s*/i, '')
  .replace(/<meta property="og:[^"]*"[^>]*>\s*/gi, '')
  .replace(/<meta name="twitter:[^"]*"[^>]*>\s*/gi, '')
  .replace(/<link rel="canonical"[^>]*>\s*/i, '')
  .replace(/<link rel="alternate"[^>]*>\s*/gi, '')
  .replace(/<script type="application\/ld\+json" id="page-schema">[\s\S]*?<\/script>\s*/i, '')
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!))
const escapeXml = (value: string) => escapeHtml(value).replace(/&#39;/g, '&apos;')
const canonicalPath = (path: string) => path.endsWith('/') ? path : `${path}/`
const isoDate = (date: string, time: string) => new Date(`${date}T${time}:00Z`).toISOString()
const postLastModified = (post: typeof posts[number]) => {
  const merged = briefings[post.id].changes?.merged
  if (merged) {
    const [date, time] = merged.split(' ')
    return isoDate(date, time)
  }
  return isoDate(post.date, briefings[post.id].time)
}
const lastModified = (path: string) => {
  if (path === '/' || path === '/foomword-teaching-sample.html') return checkedAt
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 1 && (locales.includes(parts[0] as typeof locales[number]) || parts[0] === 'research')) return checkedAt
  if (parts.at(-1) === 'research') return checkedAt
  const researchIndex = parts.indexOf('research')
  const post = researchIndex >= 0 ? posts.find(item => item.id === parts[researchIndex + 1]) : undefined
  return post ? postLastModified(post) : undefined
}
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  cacheDir: 'node_modules/.vite-prerender',
  appType: 'custom',
})
const { renderPage } = await vite.ssrLoadModule('/scripts/render.tsx') as typeof import('./render')
const { pagePath, publicPages, localeRoot } = await vite.ssrLoadModule('/src/routes.ts') as typeof import('../src/routes')
const { site } = await vite.ssrLoadModule('/src/metadata.ts') as typeof import('../src/metadata')
const { local } = await vite.ssrLoadModule('/src/projects/index.ts') as typeof import('../src/projects/index')

function documentFor(path: string) {
  const { initial, html, metadata } = renderPage(new URL(path, site))
  const head = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="robots" content="${escapeHtml(metadata.robots)}">`,
    `<link rel="canonical" href="${escapeHtml(metadata.url)}">`,
    ...metadata.alternate.map(item => `<link rel="alternate" hreflang="${item.hreflang}" href="${escapeHtml(item.href)}">`),
    `<meta property="og:type" content="${initial.route.post ? 'article' : 'website'}">`,
    '<meta property="og:site_name" content="Foomword">',
    `<meta property="og:title" content="${escapeHtml(metadata.title)}">`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}">`,
    `<meta property="og:url" content="${escapeHtml(metadata.url)}">`,
    `<meta property="og:locale" content="${escapeHtml(metadata.locale)}">`,
    `<meta property="og:image" content="${escapeHtml(metadata.image)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(metadata.imageAlt)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(metadata.image)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(metadata.imageAlt)}">`,
    `<link rel="alternate" type="application/rss+xml" title="Foomword Research RSS" href="${escapeHtml(metadata.feed)}">`,
    `<script type="application/ld+json" id="page-schema">${JSON.stringify(metadata.schema).replace(/</g, '\\u003c')}</script>`,
  ].join('')
  return template.replace(/<html lang="[^"]*">/, `<html lang="${escapeHtml(initial.lang === 'zh' ? 'zh-Hans' : initial.lang)}">`)
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-page="${escapeHtml(canonicalPath(path))}">${html}</div>`)
}

const paths = new Set<string>()
for (const lang of locales) for (const link of publicPages()) paths.add(canonicalPath(pagePath(link, lang)))
for (const path of paths) {
  const target = path === '/' ? join(dist, 'index.html') : join(dist, posix.normalize(path).replace(/^\/+/, ''), 'index.html')
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, documentFor(path))
}

const sitemapPaths = new Set([...paths, '/foomword-teaching-sample.html'])
const sitemapEntries = [...sitemapPaths].map(path => {
  const lastmod = lastModified(path)
  return `<url><loc>${escapeXml(new URL(path, site).href)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''}</url>`
}).join('')
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapEntries}</urlset>`)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /*?q=\nSitemap: ${site}/sitemap.xml\n`)
for (const lang of locales) {
  const items = posts.map(post => {
    const url = new URL(pagePath(`#research/${post.id}`, lang), site).href
    return `<item><title>${escapeXml(local(briefings[post.id].title, lang))}</title><link>${escapeXml(url)}</link><guid>${escapeXml(post.source)}</guid><pubDate>${new Date(`${post.date}T${briefings[post.id].time}:00Z`).toUTCString()}</pubDate><description>${escapeXml(local(post.summary, lang))}</description></item>`
  }).join('')
  const folder = localeRoot(lang).replace(/^\/+|\/+$/g, '')
  await mkdir(join(dist, folder), { recursive: true })
  await writeFile(join(dist, folder, 'research.xml'), `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Foomword · Research</title><link>${escapeXml(new URL(localeRoot(lang), site).href)}</link><description>Foomword research updates checked ${checkedAt}</description><lastBuildDate>${new Date(`${checkedAt}T00:00:00Z`).toUTCString()}</lastBuildDate>${items}</channel></rss>`)
}
console.log(`Prerendered ${paths.size} pages, ${sitemapPaths.size} sitemap URLs and ${locales.length} feeds`)
await vite.close()
