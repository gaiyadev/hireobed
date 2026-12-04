import type { Article } from './types'

/**
 * Real articles from gaiyaobed.hashnode.dev (checked against the RSS feed).
 * The "upcoming" topics are quoted from the series introduction, not invented titles.
 */
export const series = {
  title: 'Engineering Reliable Financial Systems',
  url: 'https://gaiyaobed.hashnode.dev/engineering-reliable-financial-systems',
  standfirst:
    'Building financial software goes beyond writing APIs, connecting payment gateways, or developing applications. It requires a deeper understanding of financial correctness, data consistency, security, scalability, and reliability.',
  parts: [
    {
      title: 'Building Fintech Systems Is Not Just About Moving Money: It’s About Trust, Consistency and Reliability',
      url: 'https://gaiyaobed.hashnode.dev/building-fintech-systems-is-not-just-about-moving-money-it-s-about-trust-consistency-and-reliability',
      date: '3 Dec 2026',
      minutes: 5,
    },
    {
      title: 'Engineering Reliable Financial Systems',
      url: 'https://gaiyaobed.hashnode.dev/engineering-reliable-financial-systems',
      date: '3 Dec 2026',
      minutes: 1,
      note: 'Series introduction',
    },
    {
      title: 'Understanding Double-Entry Ledger Systems: How to Build a Reliable Financial Record-Keeping Engine',
      url: 'https://gaiyaobed.hashnode.dev/understanding-double-entry-ledger-systems-how-to-build-a-reliable-financial-record-keeping-engine',
      date: '3 Dec 2026',
      minutes: 30,
    },
    {
      title: 'Designing a Scalable Digital Wallet System: From Account Creation to Transfers, Balances and Transaction History',
      url: 'https://gaiyaobed.hashnode.dev/designing-a-scalable-digital-wallet-system-from-account-creation-to-transfers-balances-and-transaction-history',
      date: '3 Dec 2026',
      minutes: 25,
    },
  ] satisfies Article[],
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
