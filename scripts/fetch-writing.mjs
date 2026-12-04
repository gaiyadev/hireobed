// Pulls the "Engineering Reliable Financial Systems" posts from the Hashnode RSS feed into
// src/data/series.generated.json. Runs before every build (npm "prebuild"), or by hand with
// `npm run writing`.
//
// - A post is part of the series when it is tagged "fintech" on Hashnode.
// - Posts are merged with the existing file by URL, so a post never disappears once it falls
//   out of the feed (the feed only carries the latest 20).
// - If Hashnode can't be reached, the existing file is kept and the build carries on.

import { readFile, writeFile } from 'node:fs/promises'

const FEED = process.env.WRITING_FEED_URL || 'https://gaiyaobed.hashnode.dev/rss.xml'
const SERIES_TAG = 'fintech'
const OUT = new URL('../src/data/series.generated.json', import.meta.url)
// Tuned so the estimates match Hashnode's own reading times for the existing posts.
const WORDS_PER_MINUTE = 185

const cdata = (s = '') => s.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1').trim()
const field = (item, tag) => {
  const m = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))
  return m ? cdata(m[1]) : ''
}
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, '’')
    .replace(/'/g, '’')

const formatDate = (d) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('Sept', 'Sep')

function parse(xml) {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1])
  if (!items.length) throw new Error('no <item> elements in the feed')
  return items
    .filter((item) =>
      [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].some((c) => cdata(c[1]).toLowerCase() === SERIES_TAG),
    )
    .map((item) => {
      const published = new Date(field(item, 'pubDate'))
      const text = field(item, 'content:encoded').replace(/<[^>]+>/g, ' ')
      const words = text.split(/\s+/).filter(Boolean).length
      return {
        title: decode(field(item, 'title')).replace(/\.$/, ''),
        url: field(item, 'link'),
        published: published.toISOString(),
        date: formatDate(published),
        minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
      }
    })
}

async function main() {
  let existing = []
  try {
    existing = JSON.parse(await readFile(OUT, 'utf8'))
  } catch { /* first run */ }

  let fresh
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    fresh = parse(await res.text())
  } catch (err) {
    console.warn(`[writing] Could not read ${FEED} (${err.message}). Keeping the existing ${existing.length} posts.`)
    return
  }

  const byUrl = new Map(existing.map((p) => [p.url, p]))
  for (const p of fresh) byUrl.set(p.url, p)
  const posts = [...byUrl.values()].sort((a, b) => a.published.localeCompare(b.published))

  await writeFile(OUT, JSON.stringify(posts, null, 2) + '\n')
  const added = posts.length - existing.length
  console.log(`[writing] ${posts.length} series posts${added > 0 ? ` (${added} new)` : ''}.`)
}

main()
