import type { Article } from './types'
import generated from './series.generated.json'

/**
 * Hand-kept details the feed can't provide, keyed by post URL. Anything set here wins over
 * the fetched values (e.g. Hashnode's own reading time when the estimate is off by a minute).
 */
const overrides: Record<string, Partial<Article>> = {
  'https://gaiyaobed.hashnode.dev/building-fintech-systems-is-not-just-about-moving-money-it-s-about-trust-consistency-and-reliability': { minutes: 5 },
  'https://gaiyaobed.hashnode.dev/engineering-reliable-financial-systems': { note: 'Series introduction' },
}

/**
 * The series title, standfirst and "upcoming" topics are written by hand.
 * The parts come from the Hashnode RSS feed at build time (scripts/fetch-writing.mjs):
 * every post tagged "fintech", oldest first.
 */
export const series = {
  title: 'Engineering Reliable Financial Systems',
  url: 'https://gaiyaobed.hashnode.dev/engineering-reliable-financial-systems',
  standfirst:
    'Building financial software goes beyond writing APIs, connecting payment gateways, or developing applications. It requires a deeper understanding of financial correctness, data consistency, security, scalability, and reliability.',
  parts: generated.map(({ title, url, date, minutes }): Article => ({ title, url, date, minutes, ...overrides[url] })),
  /** Written to be read as one running sentence. */
  upcoming: [
    'payment processing and transaction reliability',
    'idempotency and database consistency',
    'lending systems',
    'distributed systems and microservices',
    'Node.js, Go and Java/Spring Boot in fintech',
  ],
}

/** Selected earlier writing on systems fundamentals. */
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
  {
    title: 'Building Your Own Payment Integration: A Beginner’s Guide with PaySwift',
    url: 'https://gaiyaobed.hashnode.dev/building-your-own-payment-integration-a-beginners-guide-with-payswift',
    date: 'Dec 2023',
  },
  {
    title: 'Building Reusable CRUD APIs with TypeORM and NestJS',
    url: 'https://gaiyaobed.hashnode.dev/building-reusable-crud-apis-with-typeorm-and-nestjs',
    date: 'Feb 2023',
  },
]
