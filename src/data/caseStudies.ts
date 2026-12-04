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
    slug: 'zuka',
    number: '01',
    kicker: 'Payments over WhatsApp',
    company: 'Zuka Solutions',
    companyUrl: 'https://getzuka.ai/',
    live: 'https://getzuka.ai/',
    title: 'Moving money in a chat, safely',
    dek: 'A WhatsApp money assistant in early access in Nigeria: balances, activity, receipts, transfers and payments, with nothing sent until the user has reviewed and approved it.',
    role: 'Senior Software Engineer (Contract)',
    period: '2025 – 2026',
    location: 'Nigeria',
    stack: ['WhatsApp API', 'FastAPI', 'Node.js', 'Fastify', 'Spring Boot', 'React', 'Go'],
    image: { src: '/projects/zuka.jpg', src2x: '/projects/zuka@2x.jpg', caption: 'getzuka.ai, the public homepage.' },
    teaser:
      'Review-and-approve transfer flows, status tracking so a repeated message can’t send money twice, and identity verification kept out of the chat.',
    context: [
      'Zuka is a money assistant that lives in WhatsApp. Users check balances and activity, get receipts, and send or receive money by chatting. Account and payment services come from partner financial institutions.',
      'It was in early access in Nigeria while I worked on it, as a senior software engineer on contract with Zuka Solutions.',
    ],
    problem: [
      'Chat is convenient, which is the point, but it is a risky place to move money. A typo in an amount or a recipient is easy to make and hard to undo.',
      'Messages get retried and sometimes arrive twice. If each message is treated as a fresh instruction, the same transfer can go out twice. And identity checks involve sensitive data that shouldn’t sit in a chat history.',
    ],
    responsibility: [
      'Transfer flows that require review and approval before money moves.',
      'Status tracking to prevent duplicate sends.',
      'Identity verification and onboarding outside the chat.',
    ],
    approach: [
      'Every consequential action is shown for review first: the recipient, the amount and the fees. Nothing is sent until the user approves it.',
      'Each transfer has a tracked status. A retried or repeated message finds a transfer already in progress or completed, instead of starting a new one.',
      'Identity verification and onboarding happen in purpose-built forms outside WhatsApp, with stronger checks for higher-risk actions.',
    ],
    decisions: [
      {
        title: 'Approval before money moves',
        body: 'A confirmation step showing recipient, amount and fees turns a mistyped message into a corrected one, before it becomes a transfer that has to be reversed.',
      },
      {
        title: 'Track the transfer, not the message',
        body: 'Messages can repeat; a transfer’s status can’t. Keying behaviour to the transfer’s state is what prevents duplicate sends.',
      },
      {
        title: 'Keep sensitive steps out of the chat',
        body: 'Identity data belongs in forms built for it, not in a conversation history. Checks get stricter as the risk of the action rises.',
      },
    ],
    tradeoffs: [
      {
        title: 'Safety adds a step',
        body: 'Review-and-approve means one more message before every transfer. For money, that friction is deliberate.',
      },
      {
        title: 'Leaving the chat breaks the flow',
        body: 'Sending users to a form for verification interrupts the conversation, in exchange for keeping sensitive data out of it.',
      },
      {
        title: 'Partners own the money rails',
        body: 'Accounts and payments run on partner infrastructure, so the assistant’s reliability depends on theirs, and their failures have to be handled gracefully in the chat.',
      },
    ],
    outcome: [
      'Transfers in the chat are reviewed and approved before they are sent.',
      'A retried or repeated message can’t trigger the same transfer twice.',
      'Identity verification and onboarding run outside the chat, with stronger checks for higher-risk actions.',
    ],
  },
  {
    slug: 'worknation',
    number: '02',
    kicker: 'Enterprise learning platform',
    company: 'Outsource Global',
    companyUrl: 'https://www.outsourceglobal.com/',
    live: 'https://www.worknation.africa/',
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
    slug: 'digispray',
    number: '03',
    kicker: 'Live-event payments',
    company: 'DigiSpray',
    companyUrl: 'https://www.digispray.app/',
    live: 'https://www.digispray.app/',
    title: 'A wallet built for everyone paying at once',
    dek: 'Digital money-spraying for live events. Guests top up wallets and spray money or send gifts in real time, even remotely, and celebrants withdraw to their bank accounts.',
    role: 'Senior Full-Stack Engineer (Contract), leading the platform rebuild',
    period: '2025 – 2026',
    location: 'Lagos, Nigeria',
    stack: ['Node.js', 'Express.js', 'Redis', 'Firebase', 'Flutter', 'Vue.js'],
    image: { src: '/projects/digispray.jpg', src2x: '/projects/digispray@2x.jpg', caption: 'digispray.app, the public homepage.' },
    teaser:
      'A ledger-based wallet engine for top-ups, sprays, gifts and withdrawals, idempotency keys against duplicate sprays, verified webhooks and reconciliation, and a rebuild of the platform.',
    context: [
      'At Nigerian celebrations, guests “spray” cash on the celebrants. DigiSpray does it digitally: guests top up a wallet and spray money or send gifts in real time, including guests who can’t attend in person. Celebrants withdraw what they receive to their bank accounts.',
      'It runs on web and mobile. I joined as a senior full-stack engineer on contract and led the rebuild of the platform.',
    ],
    problem: [
      'Spraying happens in bursts: at a live event many guests send money at the same moment, and every balance has to stay exact through it.',
      'Taps get repeated and networks retry, so the same spray can arrive twice. Payment providers confirm asynchronously, and withdrawals to banks have to be paid out reliably and match the provider’s records.',
    ],
    responsibility: [
      'The wallet engine: top-ups, sprays, gifting and withdrawals.',
      'Protection against duplicate sprays, verified payment webhooks, reconciliation and KYC.',
      'Leading the rebuild of the web and mobile platform and its core business logic.',
    ],
    approach: [
      'Balances are ledger-based: every top-up, spray, gift and withdrawal is a recorded entry, and a balance is derived from those entries. Bursts of simultaneous transfers don’t race on a single overwritten number.',
      'Each spray carries an idempotency key, so a repeated tap or a network retry is recognised and not applied twice.',
      'Payment-provider webhooks are verified before they are trusted, and wallet activity is reconciled against the providers’ records. KYC checks cover withdrawals to bank accounts.',
      'Alongside this, I led an architectural refactor of the web and mobile platform and its core business logic.',
    ],
    decisions: [
      {
        title: 'Entries, not a balance column',
        body: 'Under concurrent load, a single stored balance is where updates collide. Ledger entries record each movement, and the balance follows from them.',
      },
      {
        title: 'Every spray has a key',
        body: 'An idempotency key per spray makes duplicates detectable at the point where they would do damage.',
      },
      {
        title: 'Trust the provider only after checking',
        body: 'Webhooks are verified, and records are reconciled against the provider, so a forged or missing callback can’t silently change a balance.',
      },
    ],
    tradeoffs: [
      {
        title: 'Ledgers cost reads',
        body: 'Deriving a balance from entries is more work than reading one number, especially during a burst. It buys exactness and a full history.',
      },
      {
        title: 'Keys need discipline from clients',
        body: 'Idempotency only works if web and mobile clients generate and resend keys consistently.',
      },
      {
        title: 'Rebuilding while running',
        body: 'Refactoring the platform’s core while it handles live events means changing it in steps that keep money paths working throughout.',
      },
    ],
    outcome: [
      'Balances stay accurate through bursts of simultaneous transactions at live events.',
      'Duplicate sprays are rejected by idempotency keys; provider callbacks are verified and reconciled.',
      'The rebuild reduced technical debt and sped up delivery of new payment features.',
    ],
  },
  {
    slug: 'propmo',
    number: '04',
    kicker: 'Real estate platform',
    company: 'Propmo',
    companyUrl: 'https://propmo.vercel.app/',
    live: 'https://propmo.vercel.app/',
    title: 'One record for a property, from sale to levy',
    dek: 'The backend for a platform that gives property developers, managers and owners one shared system, in place of paper, email threads and WhatsApp groups.',
    role: 'Backend Engineer (Contract)',
    period: '2026 – Present',
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'Redis', 'Next.js', 'React', 'React Native'],
    image: { src: '/projects/propmo.jpg', src2x: '/projects/propmo@2x.jpg', caption: 'propmo.vercel.app, the public homepage.' },
    teaser:
      'One data model behind three workspaces, a contract engine with section-level amendments and an audit trail, and payment verification that says exactly why a payment was rejected.',
    context: [
      'Propmo is a real estate platform with three workspaces: sales and contracts for developers, levies and residents for property managers, and portfolio and payments for property owners. Buyers and renters can browse listings and enquire directly.',
      'I work on the backend, in Laravel with PostgreSQL and Redis.',
    ],
    problem: [
      'Real estate runs on scattered paper, email threads and WhatsApp groups standing in for a system. A sale agreed by a developer has to be typed in again before a manager can charge levies on it, and again before an owner sees it in a portfolio.',
      'Contracts are negotiated over email, so nobody can say with certainty who proposed which change. Payments arrive that don’t match what was expected, and older records predate any system at all.',
    ],
    responsibility: [
      'The backend for the developer, manager and owner workspaces, with role-based access.',
      'A contract engine with version history and section-level amendment proposals.',
      'Payment verification and reconciliation against legacy records, behind a wallet and receipts.',
      'Caching and background job queues on Redis.',
    ],
    approach: [
      'All three workspaces read from one shared data model. A developer’s sale is immediately levy data for the manager and portfolio data for the owner, with nothing re-entered. Role-based access controls what each side can see and change.',
      'Contracts keep a full version history. Either side can propose an amendment to a single section, and the other side explicitly accepts or rejects it. Every proposal and decision stays in an audit trail.',
      'Incoming payments are checked against what is expected. A mismatch is flagged with a specific rejection reason, and payments are reconciled against legacy records. The wallet and receipts are generated from the same data.',
      'Reconciliation and notification work runs on Redis-backed queues, off the request path.',
    ],
    decisions: [
      {
        title: 'One model, three views',
        body: 'Three separate workspaces would mean three copies of the same property, kept in step by hand. One shared model with role-based access means a sale only has to be recorded once.',
      },
      {
        title: 'Negotiate by section, not by document',
        body: 'Section-level amendments make each change small, attributable and explicitly accepted or rejected, which is what a contract’s history needs to show.',
      },
      {
        title: 'Every rejection has a reason',
        body: 'A payment flagged with a specific reason can be fixed straight away; a generic failure turns into a support conversation.',
      },
      {
        title: 'Slow work off the request path',
        body: 'Reconciliation and notifications run as background jobs, so a user action never waits on them.',
      },
    ],
    tradeoffs: [
      {
        title: 'A shared model needs careful permissions',
        body: 'When everything lives in one model, access control does the work that separate databases would otherwise do. Every endpoint has to respect each role’s boundaries.',
      },
      {
        title: 'History is kept, so it grows',
        body: 'Versioned contracts and an audit trail store every proposal, not just the final text. That is the point, and it costs storage and some query complexity.',
      },
      {
        title: 'Legacy data is never perfectly clean',
        body: 'Reconciling against records that predate the platform means handling gaps and inconsistencies explicitly rather than assuming the old data is right.',
      },
    ],
    outcome: [
      'Ongoing.',
      'A contract’s full negotiation history is traceable instead of scattered across email threads.',
      'Payment mismatches surface with a specific reason instead of being discovered later during reconciliation.',
    ],
  },
  {
    slug: 'juiceme',
    number: '05',
    kicker: 'Payroll and earned wages',
    company: 'Juice Technology',
    companyUrl: 'https://juiceme.io/',
    live: 'https://juiceme.io/',
    title: 'Payday on any day',
    dek: 'An HR and payroll platform with an earned-wage product, so employers can pay staff any day of the month, and payroll that also works through WhatsApp.',
    role: 'Lead Software Engineer (Contract)',
    period: '2023 – 2024',
    location: 'Lagos, Nigeria',
    stack: ['Node.js', 'NestJS', 'Laravel', 'Laravel Nova', 'PostgreSQL', 'Redis', 'React', 'WhatsApp'],
    image: { src: '/projects/juiceme.jpg', src2x: '/projects/juiceme@2x.jpg', caption: 'juiceme.io, the public homepage.' },
    teaser:
      'I led system design for the HR and payroll platform, built the earned-wage wallet with ledger balances and idempotent payouts, brought payroll into WhatsApp, and built the finance dashboards.',
    context: [
      'Juice Technology builds an HR and payroll SaaS platform for employers. Its earned-wage product, Juiceme, lets employers pay staff any day rather than only at the end of the month.',
      'I was lead software engineer on contract and led the system design.',
    ],
    problem: [
      'Payroll has to be exact and on time; paying earned wages on demand makes that harder, because money moves many times a month instead of once.',
      'A payout request can be retried and a provider callback can repeat, and neither may pay an employee twice. Balances have to reconcile, and finance and operations teams need tools to manage it all.',
    ],
    responsibility: [
      'System design for the HR and payroll platform.',
      'The earned-wage wallet in NestJS: ledger balances, idempotent payouts, webhooks, reconciliation and KYC.',
      'Payroll over WhatsApp, with chatbots connected to the backend through Infobip.',
      'Admin and finance dashboards in Laravel Nova.',
    ],
    approach: [
      'The wallet is a separate NestJS service. Balances come from ledger entries, payouts are idempotent, provider webhooks are handled as events, and balances are reconciled. KYC sits in the wallet flows.',
      'The HR and payroll platform runs on Laravel, with Laravel Nova for the admin and finance dashboards that operations teams use to manage payroll.',
      'Payroll is also available in WhatsApp: chatbots connect to the backend through Infobip.',
    ],
    decisions: [
      {
        title: 'Money in its own service',
        body: 'Keeping the wallet separate from the HR platform puts the code that moves money behind one boundary, where ledger, idempotency and reconciliation rules apply to every path.',
      },
      {
        title: 'Payouts that are safe to repeat',
        body: 'With wages paid on demand, retries are routine. Idempotent payouts mean a retried request returns the original result instead of paying again.',
      },
      {
        title: 'Meet employees where they already are',
        body: 'Bringing payroll into WhatsApp through Infobip put it in an app staff already use.',
      },
    ],
    tradeoffs: [
      {
        title: 'Two stacks to run',
        body: 'NestJS for the wallet and Laravel for the HR platform means two codebases and two sets of conventions, in exchange for a clear boundary around money.',
      },
      {
        title: 'Chat is another channel to keep correct',
        body: 'WhatsApp payroll is one more client of the same backend rules, with its own message formats and failure cases to handle.',
      },
    ],
    outcome: [
      'An earned-wage wallet with ledger balances, idempotent payouts, webhooks, reconciliation and KYC.',
      'Payroll available in WhatsApp through Infobip.',
      'Laravel Nova admin and finance dashboards for the teams running payroll.',
    ],
  },
  {
    slug: 'gididash',
    number: '06',
    kicker: 'Delivery marketplace',
    company: 'GidiDash',
    companyUrl: 'https://www.gididash.com',
    live: 'https://www.gididash.com',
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
  {
    slug: 'fracxn',
    number: '07',
    kicker: 'Lending infrastructure',
    company: 'FracXn',
    companyUrl: 'https://fracxn.com/',
    live: 'https://fracxn.com/',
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
]

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)
