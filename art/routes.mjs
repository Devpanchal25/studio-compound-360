import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { pages } from '../src/data.ts'
const origin = new URL(process.env.SITE_URL || process.env.CF_PAGES_URL || 'http://127.0.0.1:4173')
  .origin
const template = await readFile('dist/index.html', 'utf8')
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
await mkdir('dist/projects', { recursive: true })
for (const { path, title, description, image } of pages) {
  const name = escape(title + ' — Studio Compound 360')
  const html = template
    .replace(/<title>.*?<\/title>/, '<title>' + name + '</title>')
    .replace(/(<meta property="og:title" content=").*?"/, '$1' + name + '"')
    .replace(
      /(<meta\s+(?:property="og:description"|name="description")\s+content=").*?"/g,
      '$1' + escape(description) + '"',
    )
    .replace('/img/theatre0.webp', origin + '/img/' + image + '0.webp')
    .replace('property="og:url" content="/"', 'property="og:url" content="' + origin + path + '"')
  await writeFile(path === '/' ? 'dist/index.html' : 'dist' + path + '.html', html)
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map(({ path }) => '<url><loc>' + origin + path + '</loc></url>').join('\n') +
    '\n</urlset>',
)
