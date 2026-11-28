#!/usr/bin/env node
/**
 * Regenerates public/sitemap.xml from src/data/*.ts — run automatically
 * before every `npm run build`. Keeps the sitemap in sync with content.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://agency-ijaz15.vercel.app'
const LASTMOD = new Date().toISOString().slice(0, 10)

const slugs = (file) =>
  [...readFileSync(join(root, 'src/data', file), 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map(
    (m) => m[1],
  )

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/work', changefreq: 'weekly', priority: '0.9' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
]

const urls = [
  ...staticRoutes,
  ...slugs('projects.ts').map((s) => ({
    path: `/work/${s}`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...slugs('posts.ts').map((s) => ({
    path: `/blog/${s}`,
    changefreq: 'yearly',
    priority: '0.6',
  })),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, changefreq, priority }) =>
      `  <url><loc>${SITE}${path}</loc><lastmod>${LASTMOD}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`

writeFileSync(join(root, 'public/sitemap.xml'), xml)
console.log(`sitemap.xml: ${urls.length} URLs (lastmod ${LASTMOD})`)
