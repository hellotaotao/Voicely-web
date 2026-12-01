// Fills the landing page template with the page rendered to HTML, once per language, so the
// text is in the page before any JavaScript runs: dist/index.html (English),
// dist/zh-hans/index.html and dist/zh-hant/index.html. Runs after `vite build` and `vite build --ssr`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url))
const placeholder = '<div id="root"></div>'
const origin = 'https://voicely.taotao.au'

const { render, htmlLang, localePrefix, locales, siteCopy } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href)
const template = await readFile(`${dist}index.html`, 'utf8')

function replaceOnce(text, from, to, what) {
  if (!text.includes(from)) throw new Error(`dist/index.html has no ${what} to replace`)
  return text.replace(from, to)
}

for (const locale of locales) {
  const html = render(locale)
  if (!html.includes('<h1>')) {
    throw new Error(`Prerendered ${locale} landing page has no <h1>; refusing to ship it`)
  }
  const copy = siteCopy[locale]
  const prefix = localePrefix[locale]
  let page = replaceOnce(template, placeholder, `<div id="root">${html}</div>`, placeholder)
  page = replaceOnce(page, '<html lang="en">', `<html lang="${htmlLang[locale]}">`, '<html lang>')
  page = replaceOnce(page, `<title>${siteCopy.en.title}</title>`, `<title>${copy.title}</title>`, '<title>')
  page = replaceOnce(page, `content="${siteCopy.en.description}"`, `content="${copy.description}"`, 'description')
  page = replaceOnce(page, `href="${origin}/"`, `href="${origin}${prefix}/"`, 'canonical link')
  const dir = prefix ? `${dist}${prefix.slice(1)}/` : dist
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}index.html`, page)
  console.log(`Prerendered ${dir.slice(dist.length)}index.html (${html.length} characters of HTML)`)
}

await rm(ssrDir, { recursive: true, force: true })
