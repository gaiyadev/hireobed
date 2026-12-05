// Writes static HTML for every route after `vite build`, so crawlers, link previews and readers
// without JavaScript get the full page. The client then hydrates it.
//
// Needs the server bundle from `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
// "/" overwrites dist/index.html; "/work/x" becomes dist/work/x.html (served at /work/x via cleanUrls).

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)
const { render, routes, metaFor, site } = await import(new URL('entry-server.js', ssrDir).href)

// The site links to the CV from three places; refuse to build if the file isn't there to download.
const cvFile = new URL(site.cv.href.slice(1), dist)
const cv = await readFile(cvFile).catch(() => null)
if (!cv) throw new Error(`prerender: CV not found. Put the PDF at public${site.cv.href} (linked from site.cv in src/data/site.ts).`)
if (cv.subarray(0, 5).toString() !== '%PDF-') throw new Error(`prerender: public${site.cv.href} is not a PDF.`)

const template = await readFile(new URL('index.html', dist), 'utf8')

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Replace one attribute value on the single tag that matches `tag`. Fails the build if it is missing. */
function setAttr(html, tag, attr, value) {
  const re = new RegExp(`(<${tag}[^>]*?\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: no <${tag}> with ${attr} in index.html`)
  return html.replace(re, `$1${escape(value)}$2`)
}

function page(path) {
  const meta = metaFor(path)
  const url = site.siteUrl + (path === '/' ? '/' : path)
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`)
  html = setAttr(html, 'meta name="description"', 'content', meta.description)
  html = setAttr(html, 'link rel="canonical"', 'href', url)
  html = setAttr(html, 'meta property="og:url"', 'content', url)
  html = setAttr(html, 'meta property="og:title"', 'content', meta.title)
  html = setAttr(html, 'meta property="og:description"', 'content', meta.description)
  html = setAttr(html, 'meta name="twitter:title"', 'content', meta.title)
  html = setAttr(html, 'meta name="twitter:description"', 'content', meta.description)
  const body = render(path)
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: empty #root not found in index.html')
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

// Any other path: Vercel serves 404.html with a 404 status. The client renders the not-found page.
const notFound = metaFor('/404')
await writeFile(
  new URL('404.html', dist),
  template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(notFound.title)}</title>\n    <meta name="robots" content="noindex" />`),
)

for (const path of routes) {
  const file = new URL(path === '/' ? 'index.html' : `${path.slice(1)}.html`, dist)
  await mkdir(dirname(file.pathname), { recursive: true })
  await writeFile(file, page(path))
  console.log(`prerendered ${path}`)
}

await rm(ssrDir, { recursive: true, force: true })
