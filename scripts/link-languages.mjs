// Links the language versions of every page in dist/ to each other. A page lives at
// <path>/index.html in English, zh-hans/<path>/index.html in Simplified Chinese and
// zh-hant/<path>/index.html in Traditional Chinese. For each page this adds hreflang links
// and the site icons to the <head>, adds a language switch to the navigation bar unless the page has one, and
// writes dist/sitemap.xml with every version. Fails when a page is missing a language.
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const origin = 'https://voicely.taotao.au'
const languages = [
  { prefix: '', hreflang: 'en', label: 'English', switchLabel: 'Language' },
  { prefix: 'zh-hans/', hreflang: 'zh-Hans', label: '简体中文', switchLabel: '语言' },
  { prefix: 'zh-hant/', hreflang: 'zh-Hant', label: '繁體中文', switchLabel: '語言' },
]

async function indexFiles(dir, rel = '') {
  const found = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (rel === '' && entry.name === 'assets') continue
      found.push(...(await indexFiles(`${dir}${entry.name}/`, `${rel}${entry.name}/`)))
    } else if (entry.name === 'index.html') {
      found.push(rel)
    }
  }
  return found
}

function languageOf(rel) {
  return languages.find((language) => language.prefix && rel.startsWith(language.prefix)) ?? languages[0]
}

const iconLinks = [
  '<link rel="icon" href="/favicon.ico" sizes="48x48" />',
  '<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
  '<link rel="manifest" href="/site.webmanifest" />',
]

// Safari renders its own App Store entry; this adds no scripts or trackers.
const appStoreBanner = '<meta name="apple-itunes-app" content="app-id=6746871154" />'
const promotesApp = (base) =>
  base === '' || base.startsWith('guides/') || base.startsWith('compare/')

const shareImage = `${origin}/voicely-share.jpg`
const escapeAttribute = (value) => value
  .replace(/&(?!#(?:x[\da-f]+|\d+);|[a-z][a-z\d]+;)/gi, '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')

function shareTags(html, rel) {
  // Use each rendered page's own translated search snippet and canonical URL.
  const head = html.slice(0, html.indexOf('</head>'))
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1]
  const description = head.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1]
  const canonical = head.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1]
  if (!title || !description || !canonical) throw new Error(`${rel}index.html lacks sharing metadata`)

  const properties = {
    'og:type': 'website',
    'og:site_name': 'Voicely',
    'og:title': title,
    'og:description': description,
    'og:url': canonical,
    'og:image': shareImage,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': 'Voicely app icon and a card introducing on-device transcription',
  }

  return [
    '<!-- voicely:share:start -->',
    ...Object.entries(properties).map(
      ([key, value]) => `<meta property="${key}" content="${escapeAttribute(value)}" />`,
    ),
    '<meta name="twitter:card" content="summary_large_image" />',
    '<!-- voicely:share:end -->',
  ]
}

const urlFor = (language, base) => `${origin}/${language.prefix}${base}`.replace(/\/$/, base === '' ? '/' : '')

const pages = new Map()
for (const rel of await indexFiles(dist)) {
  const language = languageOf(rel)
  const base = rel.slice(language.prefix.length)
  if (!pages.has(base)) pages.set(base, new Map())
  pages.get(base).set(language.hreflang, rel)
}

const missing = []
for (const [base, versions] of pages) {
  for (const language of languages) {
    if (!versions.has(language.hreflang)) missing.push(`${language.prefix}${base || '(home)'}`)
  }
}
if (missing.length) {
  throw new Error(`Every page needs English, Simplified and Traditional Chinese versions. Missing:\n  ${missing.join('\n  ')}`)
}

const sitemap = []
for (const [base, versions] of [...pages].sort(([a], [b]) => a.localeCompare(b))) {
  const alternates = languages.map(
    (language) => `<link rel="alternate" hreflang="${language.hreflang}" href="${urlFor(language, base)}" />`,
  )
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${urlFor(languages[0], base)}" />`)

  for (const language of languages) {
    const rel = versions.get(language.hreflang)
    const file = `${dist}${rel}index.html`
    let html = await readFile(file, 'utf8')
    html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, '')
    html = html.replace(/\s*<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g, '')
    if (promotesApp(base)) {
      html = html.replace(/\s*<meta name="apple-itunes-app"[^>]*>/g, '')
    }
    const headExtras = [...iconLinks, ...alternates]
    if (promotesApp(base)) {
      html = html.replace(/\s*<!-- voicely:share:start -->[\s\S]*?<!-- voicely:share:end -->/g, '')
      headExtras.push(appStoreBanner, ...shareTags(html, rel))
    }
    html = html.replace('</head>', `    ${headExtras.join('\n    ')}\n  </head>`)
    if (!html.includes('class="lang-switch"')) {
      const links = languages.map((other) =>
        other === language
          ? `<span aria-current="true" lang="${other.hreflang}">${other.label}</span>`
          : `<a href="${urlFor(other, base).slice(origin.length)}" hreflang="${other.hreflang}" lang="${other.hreflang}">${other.label}</a>`,
      )
      const block = `<div class="lang-switch" aria-label="${language.switchLabel}">${links.join('')}</div>\n      </nav>`
      if (!html.includes('</nav>')) throw new Error(`${rel}index.html has no <nav> for the language switch`)
      html = html.replace('</nav>', block)
    }
    await writeFile(file, html)

    const xhtml = languages
      .map((other) => `    <xhtml:link rel="alternate" hreflang="${other.hreflang}" href="${urlFor(other, base)}" />`)
      .join('\n')
    sitemap.push(`  <url>\n    <loc>${urlFor(language, base)}</loc>\n${xhtml}\n  </url>`)
  }
}

await writeFile(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.join('\n')}\n</urlset>\n`,
)
console.log(`Linked ${pages.size} pages in ${languages.length} languages; wrote dist/sitemap.xml with ${sitemap.length} URLs`)
