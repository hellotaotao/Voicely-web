// Fills dist/index.html with the landing page rendered to HTML, so the text is in the page
// before any JavaScript runs. Runs after `vite build` and `vite build --ssr`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url))
const placeholder = '<div id="root"></div>'

const { render } = await import(pathToFileURL(`${ssrDir}entry-server.js`).href)
const indexPath = `${dist}index.html`
const template = await readFile(indexPath, 'utf8')

if (!template.includes(placeholder)) {
  throw new Error(`dist/index.html has no ${placeholder} to fill`)
}

const html = render()
if (!html.includes('<h1>')) {
  throw new Error('Prerendered landing page has no <h1>; refusing to ship it')
}

await writeFile(indexPath, template.replace(placeholder, `<div id="root">${html}</div>`))
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered dist/index.html (${html.length} characters of HTML)`)
