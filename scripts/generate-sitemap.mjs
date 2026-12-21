import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { popularBees, guides, curiosities, featuredArticle, plants } from '../src/data/content.ts'
import { recommendedPlants } from '../src/data/plantGuides.ts'

let envText = ''
try {
  envText = await readFile('.env', 'utf8')
} catch {
  // Environment variables may be supplied by the host (GitHub Actions sets VITE_SITE_URL).
}

const fileUrl = envText
  .match(/^VITE_SITE_URL\s*=\s*(.+)$/m)?.[1]
  ?.trim()
  .replace(/^['"]|['"]$/g, '')

const site = (process.env.VITE_SITE_URL || fileUrl)?.replace(/\/$/, '')

if (!site || !/^https:\/\//.test(site)) {
  console.log('Sitemap skipped: set VITE_SITE_URL to the public HTTPS domain before production build.')
  process.exit(0)
}

const plantSlugs = [...new Set([...recommendedPlants.map(item => item.slug), ...plants.map(item => item.slug)])]

const paths = [
  '/',
  '/conheca-as-abelhas',
  '/abelhas-sem-ferrao',
  '/meliponicultura',
  '/plantas-para-abelhas',
  '/curiosidades',
  '/diario',
  '/nosso-projeto',
  '/contato',
  '/privacidade',
  '/aviso-iscas',
  ...popularBees.map(item => `/abelhas/${item.slug}`),
  ...guides.map(item => `/meliponicultura/${item.slug}`),
  ...curiosities.map(item => `/curiosidades/${item.slug}`),
  `/artigos/${featuredArticle.slug}`,
  ...plantSlugs.map(slug => `/plantas/${slug}`),
]

const uniquePaths = [...new Set(paths)]
const locFor = path => (path === '/' ? `${site}/` : `${site}/#${path}`)
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniquePaths
  .map(path => `  <url><loc>${locFor(path)}</loc></url>`)
  .join('\n')}\n</urlset>\n`

await mkdir('dist', { recursive: true })
await writeFile('dist/sitemap.xml', xml, 'utf8')
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`, 'utf8')
console.log(`Sitemap created for ${site} (${uniquePaths.length} URLs in HashRouter format)`)
