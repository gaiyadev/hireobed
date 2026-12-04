import type { Article } from './types'
import generated from './series.generated.json'

/**
 * Hand-kept details the feed can't provide, keyed by post URL. Anything set here wins over
 * the fetched values (e.g. Hashnode's own reading time when the estimate is off by a minute).
 */
const overrides: Record<string, Partial<Article>> = {
  'https://gaiyaobed.hashnode.dev/building-fintech-systems-is-not-just-about-moving-money-it-s-about-trust-consistency-and-reliability': { minutes: 5 },
}

/**
 * The series title, standfirst and "upcoming" topics are written by hand.
 * The parts come from the Hashnode RSS feed at build time (scripts/fetch-writing.mjs):
 * every post tagged "fintech", oldest first.
 */
const SERIES_URL = 'https://gaiyaobed.hashnode.dev/engineering-reliable-financial-systems'

const allParts = generated.map(({ title, url, date, minutes }): Article => ({ title, url, date, minutes, ...overrides[url] }))

export const series = {
  title: 'Engineering Reliable Financial Systems',
  url: SERIES_URL,
  standfirst:
    'How a payment should move through a system that can’t afford to lose it or send it twice: idempotency, ledgers, outboxes and reconciliation, written from the systems I’ve built.',
  /** The introduction, listed before the numbered parts whatever its feed date. */
  intro: allParts.find((p) => p.url === SERIES_URL),
  parts: allParts.filter((p) => p.url !== SERIES_URL),
  /** Written to be read as one running sentence. */
  upcoming: [
    'payment processing and transaction reliability',
    'idempotency and database consistency',
    'lending systems',
    'distributed systems and microservices',
    'Node.js, Go and Java/Spring Boot in fintech',
  ],
}

/** Selected earlier writing on systems fundamentals. The full archive is linked from the section. */
export const earlierWriting: Article[] = [
  {
    title: 'Unlocking Data Integrity: A Deep Dive into Relational Databases and ACID Transactions',
    url: 'https://gaiyaobed.hashnode.dev/unlocking-data-integrity-a-deep-dive-into-relational-databases-and-acid-transactions',
    date: 'Nov 2023',
  },
  {
    title: 'Scaling Horizontally: Exploring the World of Database Partitioning and Sharding',
    url: 'https://gaiyaobed.hashnode.dev/scaling-horizontally-exploring-the-world-of-database-partitioning-and-sharding',
    date: 'Nov 2023',
  },
  {
    title: 'Understanding the Fundamentals of Load Balancing in System Design',
    url: 'https://gaiyaobed.hashnode.dev/understanding-the-fundamentals-of-load-balancing-in-system-design',
    date: 'Nov 2023',
  },
]
