import assert from 'node:assert/strict'
import { readdir, readFile, stat } from 'node:fs/promises'
import { join, relative } from 'node:path'

const root = 'dist'
const htmlFiles: string[] = []
async function collect(directory: string) {
  for (const entry of await readdir(directory)) {
    const path = join(directory, entry)
    if ((await stat(path)).isDirectory()) await collect(path)
    else if (path.endsWith('.html')) htmlFiles.push(path)
  }
}
await collect(root)
assert.ok(htmlFiles.length > 100, `Expected prerendered HTML pages, found ${htmlFiles.length}`)

const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8')
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
assert.equal(sitemapUrls.length, htmlFiles.length, `Sitemap has ${sitemapUrls.length} URLs but dist has ${htmlFiles.length} HTML files`)
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap must not contain duplicate URLs')
assert.ok(sitemap.includes('<lastmod>'), 'Sitemap must include lastmod for maintained content')
assert.ok(sitemap.includes('foomword-teaching-sample.html'), 'Teaching sample must be discoverable from sitemap')
assert.ok((await readFile(join(root, 'robots.txt'), 'utf8')).includes('Sitemap:'), 'robots.txt must point to sitemap.xml')

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8')
  const displayPath = relative(root, file)
  assert.equal((html.match(/<title>/gi) ?? []).length, 1, `${displayPath} must have one title`)
  assert.equal((html.match(/<meta name="description"/gi) ?? []).length, 1, `${displayPath} must have one description`)
  assert.equal((html.match(/<link rel="canonical"/gi) ?? []).length, 1, `${displayPath} must have one canonical`)
  assert.equal((html.match(/<script type="application\/ld\+json"/gi) ?? []).length, 1, `${displayPath} must have one JSON-LD block`)
  const jsonLd = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1]
  assert.ok(jsonLd, `${displayPath} must contain JSON-LD content`)
  assert.doesNotThrow(() => JSON.parse(jsonLd), `${displayPath} JSON-LD must be valid JSON`)
  assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, `${displayPath} must have one h1`)
  assert.match(html, /<meta property="og:image"[^>]+>/, `${displayPath} must have a social image`)
  assert.match(html, /<meta name="twitter:title"[^>]+>/, `${displayPath} must have Twitter metadata`)
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  assert.ok(canonical?.startsWith('https://foomword.ai/'), `${displayPath} canonical must use the production origin`)
  assert.ok(canonical && sitemapUrls.includes(canonical), `${displayPath} canonical must be present in sitemap`)
  if (canonical) {
    const canonicalPath = new URL(canonical).pathname
    const outputPath = canonicalPath === '/'
      ? join(root, 'index.html')
      : canonicalPath.endsWith('/')
        ? join(root, canonicalPath.slice(1), 'index.html')
        : join(root, canonicalPath.slice(1))
    await stat(outputPath)
  }
  if (displayPath !== 'foomword-teaching-sample.html') {
    assert.equal((html.match(/<link rel="alternate" hreflang=/g) ?? []).length, 7, `${displayPath} must expose all language alternates`)
    for (const [, href] of html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)) {
      assert.ok(sitemapUrls.includes(href), `${displayPath} alternate must be present in sitemap`)
    }
    assert.match(html, /<meta name="robots" content="index,follow,max-image-preview:large">|<meta name="robots" content="noindex,follow">/, `${displayPath} must declare robots policy`)
  }
}

console.log(`SEO checked ${htmlFiles.length} HTML pages and ${sitemapUrls.length} sitemap URLs`)
