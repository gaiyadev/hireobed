import type { CaseStudy } from './types'

/**
 * Long-form case studies.
 * Sources: CV (FracXn, WorkNation), details supplied by the owner (lending workflows, weekly
 * repayments, lending partners, WorkNation team size, data migration, background jobs, exports),
 * and the GidiDash write-up the owner supplied. "Trade-offs" are engineering commentary on the
 * stated designs, not additional claims. No metric appears unless it is in the CV.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'fracxn',
    number: '01',
    kicker: 'Lending infrastructure',
    company: 'FracXn',
    companyUrl: 'https://fracxn.com/',
    title: 'Lending infrastructure for four financial products',
    dek: 'Loans, invoice financing, payroll and instant settlements for businesses in the UAE, built so that every movement of money can be explained after the fact.',
    role: 'Senior Software Engineer (Contract)',
    period: '2024 – 2025',
    location: 'Dubai, UAE',
    stack: ['AdonisJS', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis', 'React', 'Next.js'],
    teaser:
      'Backend services for a lending app, payroll, invoice financing and instant settlements: origination to repayment, with ledger balances, idempotent payment APIs and reconciliation against bank and processor records.',
    context: [
      'FracXn builds financial products for businesses in the UAE. During my contract I worked on four of them: a lending app, payroll, invoice financing and instant settlements.',
      'All four move money on behalf of customers, and all four depend on parties outside the system: banks, an open-banking provider, a payment processor, accounting software, an identity provider and external lending partners.',
    ],
    problem: [
      'Lending is a sequence of commitments. An application becomes an approval, an approval becomes a disbursement, and a disbursement becomes a schedule of repayments, weekly for some products. Each step changes who owes what.',
      'If a step runs twice, stops halfway, or disagrees with the bank’s records, the result is a financial error, not a display bug. The system had to make those steps safe to retry and provable afterwards.',
    ],
    responsibility: [
      'Backend services for the lending, payroll, invoice financing and instant settlement products.',
      'Loan origination, approval, disbursement and repayment processing, including weekly repayment schedules, and invoice financing and factoring.',
      'A risk scoring service that helps lenders assess borrower creditworthiness.',
      'Integrations with Lean Technologies (open banking), Emirates NBD and Stripe for account data, settlements and customer payments, and with external lending partners.',
      'Finance automation: OCR document extraction, and QuickBooks, Zoho Books and Wafeq integrations.',
      'UAE PASS digital identity for onboarding, and KYC across the loan and settlement flows.',
      'Responsive React and Next.js frontends for the products.',
    ],
    approach: [
      'The lending products covered the whole lifecycle: origination, approval, disbursement and repayment. Underneath them, the money paths shared the same foundations.',
      'Balances were ledger-based: derived from recorded entries rather than stored as a number that gets overwritten. Payment APIs were idempotent, so a client retry after a timeout returns the original result instead of moving money again. Webhooks from providers were handled as events that can arrive late or more than once, and the loan and settlement flows were reconciled against the providers’ records.',
      'Identity and compliance sat inside the flows rather than beside them: UAE PASS for onboarding and KYC across loans and settlements.',
    ],
    decisions: [
      {
        title: 'Balances come from a ledger, not a column',
        body: 'A stored balance can drift silently. A balance derived from entries is always the sum of its history, which is exactly what lenders, auditors and support teams ask to see.',
      },
      {
        title: 'Every payment call is safe to repeat',
        body: 'Idempotent payment APIs turn the most dangerous failure in lending, a duplicate disbursement or charge after a retry, into a non-event.',
      },
      {
        title: 'Check the outside world, don’t assume it',
        body: 'Banks and processors are the other half of every transaction. Reconciling against their records means a mismatch is found by the system rather than by a customer.',
      },
      {
        title: 'Risk scoring as its own service',
        body: 'Lenders needed a way to assess borrower creditworthiness. It was built as a dedicated service, separate from the payment paths it informs.',
      },
    ],
    tradeoffs: [
      {
        title: 'A trustworthy history costs rows',
        body: 'A ledger grows faster than a balance column, and reading a balance means summing or snapshotting entries. In finance, that cost buys an audit trail.',
      },
      {
        title: 'Idempotency is a contract with clients',
        body: 'Each payment request needs a key and a stored result, and clients have to send keys consistently. It is still far cheaper than reversing a duplicate disbursement.',
      },
      {
        title: 'Every partner fails differently',
        body: 'An open-banking provider, a bank, a processor, three accounting tools, an identity provider and lending partners each have their own timeouts, retries and data formats. Each integration needs its own handling for failure and mismatch.',
      },
    ],
    outcome: [
      'Backend services delivered for four financial products: loans, payroll, invoice financing and instant settlements.',
      'Ledger balances, idempotent payment APIs, webhook handling, reconciliation and KYC across the loan and settlement flows.',
      'Risk scoring for lenders, and finance operations automated with OCR extraction and accounting integrations.',
      'Onboarding with UAE PASS digital identity.',
    ],
  },
  {
    slug: 'worknation',
    number: '02',
    kicker: 'Enterprise learning platform',
    company: 'Outsource Global',
    companyUrl: 'https://www.outsourceglobal.com/',
    title: 'Leading WorkNation through scale and a rebuild',
    dek: 'Four years as lead engineer on a workforce-development and learning platform: a team of seven to eight developers, a move to microservices, and 100K+ requests per second at 99.9% uptime.',
    role: 'Lead Software Engineer (Full time)',
    period: '2021 – 2025',
    location: 'Abuja, Nigeria',
    team: 'About 7–8 developers',
    stack: ['Node.js', 'NestJS', 'AdonisJS', 'PostgreSQL', 'Redis', 'Moodle'],
    image: { src: '/projects/worknation.jpg', src2x: '/projects/worknation@2x.jpg', caption: 'worknation.africa, the public homepage.' },
    teaser:
      'Led a team of seven to eight developers on Outsource Global’s learning and workforce platform, re-engineered it into microservices, and scaled it to 100K+ requests per second at 99.9% uptime.',
    figures: [
      { value: '100K+', label: 'requests per second' },
      { value: '99.9%', label: 'uptime' },
      { value: '40%', label: 'faster API responses, with caching' },
      { value: '60%', label: 'more efficient technical hiring' },
      { value: '30%', label: 'fewer defects after review standards' },
    ],
    context: [
      'WorkNation is Outsource Global’s workforce-development platform: learning, skills and career assessment, and connecting people to work.',
      'It serves a large number of users at once, which makes performance and reliability part of the product, not only an engineering concern.',
    ],
    problem: [
      'The platform had been built as a monolith on both the backend and the frontend. As usage grew, reliability and deployment speed became the limits.',
      'At the same time the business needed new products, including a better way to assess engineering candidates, and a growing team needed a way to keep quality up while shipping them.',
    ],
    responsibility: [
      'Led a team of about seven to eight developers; set code review standards and mentored engineers.',
      'Platform architecture, including re-engineering the backend and frontend into microservices.',
      'Large-scale data migration.',
      'Background processing, including notification and export workflows.',
      'Performance and scalability work, including caching on high-traffic paths.',
      'Built a coding challenge platform for technical hiring, plus career and skills assessment tools.',
      'Delivered multiple projects from concept to production.',
    ],
    approach: [
      'The backend and frontend were re-engineered into microservices, so parts of the platform could be released and scaled without moving everything at once. Reliability and deployment speed both improved.',
      'Work that didn’t need to happen while a user waited moved into background processing, notifications and exports among it. Caching on the busiest paths cut API response times by 40%.',
      'Alongside the platform work, the team built a coding challenge platform that made technical hiring 60% more efficient, and career and skills assessment tools.',
    ],
    decisions: [
      {
        title: 'Split where things need to move independently',
        body: 'Microservices on both backend and frontend improved reliability and deployment speed: a release or a failure in one area no longer has to involve the rest.',
      },
      {
        title: 'Keep slow work off the request path',
        body: 'Notifications and exports run as background work, so the requests users wait on stay fast.',
      },
      {
        title: 'Cache the hot paths',
        body: 'Caching on high-traffic paths cut API response times by 40%.',
      },
      {
        title: 'Raise the floor with review standards',
        body: 'Code review standards cut defects by 30% and spread knowledge across a team of seven to eight engineers.',
      },
    ],
    tradeoffs: [
      {
        title: 'More services, more operations',
        body: 'Microservices trade one deployable for many. Each one has to be deployed, monitored and versioned, and calls between them can fail.',
      },
      {
        title: 'Speed from caching costs freshness',
        body: 'Every cache is a decision about how stale a read is allowed to be.',
      },
      {
        title: 'Background work needs its own reliability',
        body: 'When a job sends notifications or builds an export, no user is watching it fail. It needs retries and monitoring of its own.',
      },
    ],
    outcome: [
      '100K+ requests per second at 99.9% uptime.',
      'API response times 40% faster with caching.',
      'Technical hiring 60% more efficient with the coding challenge platform.',
      'Defects down 30% after introducing code review standards.',
    ],
  },
  {
    slug: 'gididash',
    number: '03',
    kicker: 'Delivery marketplace',
    company: 'GidiDash',
    companyUrl: 'https://www.gididash.com',
    title: 'One order, three parties, a live map',
    dek: 'The backend for a Lagos delivery marketplace that connects customers, local vendors and independent riders, where every order has to look the same to all three.',
    role: 'Backend Engineer (Contract)',
    period: '2026 – Present',
    location: 'Lagos, Nigeria',
    stack: ['NestJS', 'Node.js', 'PostgreSQL', 'Redis', 'WebSocket', 'Flutter', 'React'],
    image: { src: '/projects/gididash.jpg', src2x: '/projects/gididash@2x.jpg', caption: 'gididash.com, the public homepage.' },
    teaser:
      'I built the backend: an explicit order lifecycle, live rider tracking over WebSockets, a transactional outbox so notification emails can’t be lost, and settlements derived from orders.',
    context: [
      'GidiDash is an on-demand delivery marketplace in Lagos. Customers order from local vendors (restaurants, retailers, small businesses) and independent riders deliver.',
      'Vendors get an order dashboard and itemized settlements; riders get self-scheduled work and clear payouts. I built the backend.',
    ],
    problem: [
      'A single delivery passes through three parties who each need a consistent view of it: the customer who ordered, the vendor preparing it and the rider carrying it.',
      'Every change of state has to be agreed, shown live, and followed by the right notification, including when a request fails halfway or the email provider is down. And every payout has to trace back to the orders behind it.',
    ],
    responsibility: [
      'The backend for the customer, vendor and rider sides of the marketplace.',
      'The order lifecycle and its transitions.',
      'Live rider tracking over WebSockets.',
      'Notification emails through a transactional outbox.',
      'Itemized vendor settlements and rider payouts.',
    ],
    approach: [
      'Orders move through an explicit lifecycle: placed, accepted by a vendor, assigned to a rider, picked up, delivered. Each transition is validated against the order’s current state, so the three sides can’t drift apart.',
      'While a delivery is active, the rider’s location streams to the customer and vendor over a WebSocket connection instead of the apps polling for it.',
      'Emails use the transactional outbox pattern. The email event is written in the same database transaction as the order or payout change; a separate dispatcher delivers it and retries on failure. A crash or a mail-provider outage can no longer lose a notification.',
      'Vendor settlements and rider payouts are generated from the order and delivery records themselves, not from a running balance.',
    ],
    decisions: [
      {
        title: 'Make the order’s state explicit',
        body: 'An explicit lifecycle, shared by all three sides, turns “where is my order?” into a question the system can always answer.',
      },
      {
        title: 'Push location, don’t poll for it',
        body: 'A WebSocket per active delivery sends updates when they happen, instead of every app asking the server on a timer.',
      },
      {
        title: 'Write the email with the change that causes it',
        body: 'The outbox row commits atomically with the state change. Either both happen or neither does, so there is no order that changed without its notification queued.',
      },
      {
        title: 'Derive money from orders',
        body: 'Settlements and payouts built from order and delivery records can be checked against the exact orders they came from.',
      },
    ],
    tradeoffs: [
      {
        title: 'Not lost is not the same as exactly once',
        body: 'An outbox guarantees an email isn’t lost. If the dispatcher crashes after sending but before marking the row as sent, it can send again, so delivery is at-least-once and the dispatcher has to allow for that.',
      },
      {
        title: 'Live connections are state',
        body: 'Each WebSocket is a long-lived resource to scale, and mobile networks drop. Clients have to reconnect and catch up.',
      },
      {
        title: 'Strict transitions reject things',
        body: 'Validating every transition means some requests are refused, such as a rider marking an order delivered before pickup. The apps have to handle those refusals well.',
      },
    ],
    outcome: [
      'Ongoing. The apps are listed as coming soon on the App Store and Google Play.',
      'The backend covers ordering, the order lifecycle, live rider tracking, outbox-backed notifications, and vendor settlements and rider payouts.',
    ],
  },
]

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)
