import type { CaseStudy } from './types'

/**
 * Long-form case studies.
 * Sources: CV (FracXn, WorkNation), details supplied by the owner (lending workflows, weekly
 * repayments, lending partners, WorkNation team size, data migration, background jobs, exports),
 * and the GidiDash write-up the owner supplied. No metric appears unless it is in the CV.
 *
 * Each case orders and names its own sections (`sections`), so the write-ups don't all follow
 * one template. Leave a section out when it would only repeat another.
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
      'Review-and-approve transfer flows, bill payments, status tracking so a repeated message can’t send money twice, and identity verification kept out of the chat.',
    sections: [
      ['problem', 'The risk'],
      ['context', 'Context'],
      ['responsibility', 'What I built'],
      ['approach', 'How it works'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'What it costs'],
    ],
    context: [
      'Zuka is a money assistant inside WhatsApp. People check balances and recent activity, pull up receipts, buy airtime, pay electricity and TV bills, and send or receive money by chatting. The accounts and payment services behind it belong to partner financial institutions.',
      'It was in early access in Nigeria while I worked on it, as a senior software engineer on contract with Zuka Solutions.',
    ],
    problem: [
      'Chat makes moving money easy, and that is also the risk. A typo in an amount or a recipient takes a second to make and much longer to undo.',
      'WhatsApp messages get retried and sometimes arrive twice. Treat each one as a new instruction and the same transfer goes out twice. Identity checks raise a separate problem: they involve personal data that shouldn’t end up in a chat history.',
    ],
    responsibility: [
      'The transfer flow, which requires review and approval before any money moves.',
      'Bill payments from the chat: airtime, electricity and TV subscriptions.',
      'Status tracking that stops duplicate sends.',
      'Identity verification and onboarding, outside the chat.',
    ],
    approach: [
      'Before anything consequential happens, the assistant shows the recipient, the amount and the fees, and waits. Nothing is sent until the user approves.',
      'Every transfer has a tracked status. When a retried or repeated message comes in, it finds the transfer already in progress or completed, and no new transfer starts.',
      'Verification and onboarding happen in dedicated forms outside WhatsApp. Higher-risk actions get stronger checks.',
    ],
    decisions: [
      {
        title: 'A confirmation step before every transfer',
        body: 'Showing the recipient, amount and fees catches a mistyped message while it can still be corrected, before it becomes a transfer that has to be reversed.',
      },
      {
        title: 'Duplicate checks keyed to the transfer',
        body: 'A message can arrive twice, but a transfer has only one status. Checking that status before acting is what prevents a second send.',
      },
      {
        title: 'Identity checks in forms built for them',
        body: 'Personal data goes through purpose-built forms and stays out of the conversation history. The checks get stricter as the risk of the action goes up.',
      },
    ],
    tradeoffs: [
      {
        title: 'An extra message per transfer',
        body: 'Review and approval add a step to every transfer. With money involved, we chose that friction on purpose.',
      },
      {
        title: 'Verification interrupts the chat',
        body: 'Sending people to a form breaks the conversation for a moment. In return, sensitive data stays out of it.',
      },
      {
        title: 'Reliability depends on partners',
        body: 'Accounts and payments run on partner infrastructure, so the assistant is only as reliable as they are, and their failures have to be handled gracefully inside the chat.',
      },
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
    dek: 'Four years as lead engineer on a workforce-development and learning platform: a team of seven to eight developers, a move to microservices, and 99.9% uptime.',
    role: 'Lead Software Engineer (Full time)',
    period: '2021 – 2025',
    location: 'Abuja, Nigeria',
    team: 'About 7–8 developers',
    stack: ['Node.js', 'NestJS', 'AdonisJS', 'PostgreSQL', 'Redis', 'Moodle'],
    image: { src: '/projects/worknation.jpg', src2x: '/projects/worknation@2x.jpg', caption: 'worknation.africa, the public homepage.' },
    teaser:
      'Led a team of seven to eight developers on Outsource Global’s learning and workforce platform, re-engineered it into microservices, and owned its background processing, caching and a large-scale data migration.',
    figures: [
      { value: '99.9%', label: 'uptime' },
      { value: '40%', label: 'faster API responses, with caching' },
      { value: '60%', label: 'more efficient technical hiring' },
      { value: '30%', label: 'fewer defects after review standards' },
    ],
    sections: [
      ['responsibility', 'The team and my role'],
      ['context', 'The platform'],
      ['problem', 'Why it had to change'],
      ['approach', 'The rebuild'],
      ['decisions', 'Key decisions'],
      ['tradeoffs', 'Costs we took on'],
    ],
    context: [
      'WorkNation is Outsource Global’s workforce-development platform: learning, skills and career assessment, and connecting people to work.',
      'A large number of people use it at the same time, so performance and reliability show up directly in the product.',
    ],
    problem: [
      'Both the backend and the frontend had been built as monoliths. As usage grew, they limited how reliably the platform ran and how quickly we could deploy.',
      'At the same time the business wanted new products, including a better way to assess engineering candidates, and the team was growing. We needed to keep quality up while shipping more.',
    ],
    responsibility: [
      'Led a team of about seven to eight developers, set the code review standards and mentored engineers.',
      'Platform architecture, including re-engineering the backend and frontend into microservices.',
      'A large-scale data migration.',
      'Background processing for notifications and exports.',
      'Performance and scalability work, including caching on the busiest paths.',
      'A coding challenge platform for technical hiring, and career and skills assessment tools.',
      'Several projects taken from concept to production.',
    ],
    approach: [
      'We split the backend and frontend into microservices, so one part of the platform could be released or scaled without moving the rest. Reliability and deployment speed both improved.',
      'Anything a user didn’t need to wait for, including notifications and exports, moved into background jobs. Caching on the busiest paths cut API response times by 40%.',
      'Alongside the platform work, the team built a coding challenge platform, which made technical hiring 60% more efficient, and the career and skills assessment tools.',
    ],
    decisions: [
      {
        title: 'Splitting the platform where parts needed to move independently',
        body: 'With microservices on the backend and frontend, a release or a failure in one area no longer involved the rest of the platform.',
      },
      {
        title: 'Notifications and exports as background jobs',
        body: 'Users no longer wait on them, so the requests they do wait on stay fast.',
      },
      {
        title: 'Caching on the busiest paths',
        body: 'This cut API response times by 40%.',
      },
      {
        title: 'Code review standards for the whole team',
        body: 'They cut defects by 30% and spread knowledge across a team of seven to eight engineers.',
      },
    ],
    tradeoffs: [
      {
        title: 'More services to operate',
        body: 'Many deployables replace one. Each has to be deployed, monitored and versioned, and the calls between them can fail.',
      },
      {
        title: 'Cached data can be stale',
        body: 'Every cache comes with a decision about how out of date a read is allowed to be.',
      },
      {
        title: 'Background jobs fail out of sight',
        body: 'No user is watching when a notification or export job fails, so the jobs need retries and monitoring of their own.',
      },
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
    sections: [
      ['context', 'What DigiSpray does'],
      ['problem', 'Why bursts are hard'],
      ['responsibility', 'My role'],
      ['approach', 'The wallet engine'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'Trade-offs'],
      ['outcome', 'Where it landed'],
    ],
    context: [
      'At Nigerian celebrations, guests “spray” cash on the celebrants. DigiSpray does it digitally: guests top up a wallet and spray money or send gifts in real time, including guests who can’t be there in person. Celebrants withdraw what they receive to their bank accounts.',
      'It runs on web and mobile. I joined as a senior full-stack engineer on contract and led the rebuild of the platform.',
    ],
    problem: [
      'Spraying comes in bursts. At a live event many guests send money at the same moment, and every balance has to stay exact through it.',
      'Taps get repeated and networks retry, so the same spray can arrive twice. Payment providers confirm asynchronously, and withdrawals to banks have to be paid out reliably and match the provider’s records.',
    ],
    responsibility: [
      'The wallet engine: top-ups, sprays, gifting and withdrawals.',
      'Protection against duplicate sprays, verified payment webhooks, reconciliation and KYC.',
      'Leading the rebuild of the web and mobile platform and its core business logic.',
    ],
    approach: [
      'Balances are kept as a ledger. Every top-up, spray, gift and withdrawal is recorded as an entry, and a balance is calculated from those entries. When many transfers land at once, each adds an entry; none of them races to overwrite a single number.',
      'Each spray carries an idempotency key, so a repeated tap or a network retry is recognised and applied only once.',
      'Webhooks from payment providers are verified before the system acts on them, and wallet activity is reconciled against the providers’ records. KYC checks cover withdrawals to bank accounts.',
      'Alongside this, I led an architectural refactor of the web and mobile platform and its core business logic.',
    ],
    decisions: [
      {
        title: 'Ledger entries for every movement of money',
        body: 'Under concurrent load, a single stored balance is where updates collide. Recording each movement as an entry avoids that, and the balance is calculated from the entries.',
      },
      {
        title: 'An idempotency key on every spray',
        body: 'Duplicates are caught at the point where they would do damage: when the spray is applied.',
      },
      {
        title: 'Verify webhooks, then reconcile',
        body: 'Callbacks are verified and records are reconciled against the provider, so a forged or missing callback can’t quietly change a balance.',
      },
    ],
    tradeoffs: [
      {
        title: 'Balances take more work to read',
        body: 'Calculating a balance from entries costs more than reading one number, especially during a burst. In return the balance is exact and comes with a full history.',
      },
      {
        title: 'Clients must send keys consistently',
        body: 'Idempotency only works if the web and mobile apps generate and resend keys the same way every time.',
      },
      {
        title: 'Rebuilding a live system',
        body: 'Refactoring the core while it handles live events means making changes in steps that keep the money paths working the whole time.',
      },
    ],
    outcome: [
      'Balances stay accurate through bursts of simultaneous transactions at live events.',
      'Duplicate sprays are rejected by their idempotency keys, and provider callbacks are verified and reconciled.',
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
    sections: [
      ['problem', 'Before Propmo'],
      ['context', 'The platform'],
      ['responsibility', 'My part'],
      ['approach', 'How it works'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'Trade-offs'],
      ['outcome', 'So far'],
    ],
    context: [
      'Propmo is a real estate platform with three workspaces: sales and contracts for developers, levies and residents for property managers, and portfolio and payments for property owners. Buyers and renters can browse listings and enquire directly.',
      'I work on the backend, in Laravel with PostgreSQL and Redis.',
    ],
    problem: [
      'Real estate still runs on paper, email threads and WhatsApp groups. A sale agreed by a developer has to be typed in again before a manager can charge levies on it, and again before an owner sees it in a portfolio.',
      'Contracts are negotiated over email, so nobody can say for certain who proposed which change. Payments come in that don’t match what was expected, and some records predate any system at all.',
    ],
    responsibility: [
      'The backend for the developer, manager and owner workspaces, with role-based access.',
      'A contract engine with version history and section-level amendment proposals.',
      'Payment verification and reconciliation against legacy records, behind a wallet and receipts.',
      'Caching and background job queues on Redis.',
    ],
    approach: [
      'All three workspaces read from one shared data model. When a developer records a sale, it is immediately levy data for the manager and portfolio data for the owner, with nothing typed in twice. Role-based access controls what each side can see and change.',
      'Contracts keep a full version history. Either side can propose an amendment to a single section, and the other side accepts or rejects it. Every proposal and decision goes into an audit trail.',
      'Incoming payments are checked against what was expected. A mismatch is flagged with a specific rejection reason, and payments are reconciled against legacy records. The wallet and receipts are generated from the same data.',
      'Reconciliation and notifications run on Redis-backed queues, outside the request path.',
    ],
    decisions: [
      {
        title: 'One data model for all three workspaces',
        body: 'Separate workspaces would mean three copies of the same property, kept in sync by hand. With one model and role-based access, a sale is recorded once.',
      },
      {
        title: 'Amendments proposed one section at a time',
        body: 'Each change stays small, has a clear author and is explicitly accepted or rejected, which is the history a contract needs to show.',
      },
      {
        title: 'A specific reason for every rejected payment',
        body: 'With a specific reason, the problem can be fixed straight away. A generic failure turns into a support conversation.',
      },
      {
        title: 'Queues for reconciliation and notifications',
        body: 'They run as background jobs, so a user action never waits on them.',
      },
    ],
    tradeoffs: [
      {
        title: 'Permissions carry more weight',
        body: 'With everything in one model, access control does the job separate databases would otherwise do. Every endpoint has to respect each role’s limits.',
      },
      {
        title: 'The history keeps growing',
        body: 'Versioned contracts and the audit trail store every proposal, as well as the final text. That costs storage and makes some queries more complex.',
      },
      {
        title: 'Legacy records are messy',
        body: 'Records from before the platform have gaps and inconsistencies, so reconciliation handles them explicitly and doesn’t assume the old data is right.',
      },
    ],
    outcome: [
      'The work is ongoing.',
      'A contract’s full negotiation history can be traced in one place, where before it was scattered across email threads.',
      'Payment mismatches surface with a specific reason when they happen, where before they were found later during reconciliation.',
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
    sections: [
      ['context', 'Context'],
      ['problem', 'What makes on-demand pay hard'],
      ['approach', 'How it’s built'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'Trade-offs'],
      ['responsibility', 'My role, in short'],
    ],
    context: [
      'Juice Technology builds an HR and payroll SaaS platform for employers. Its earned-wage product, Juiceme, lets employers pay staff on any day, where payroll usually means the end of the month.',
      'I was lead software engineer on contract and led the system design.',
    ],
    problem: [
      'Payroll has to be exact and on time. Paying earned wages on demand makes that harder, because money moves many times a month where it used to move once.',
      'A payout request can be retried and a provider callback can repeat, and neither may pay an employee twice. Balances have to reconcile, and the finance and operations teams need tools to manage all of it.',
    ],
    responsibility: [
      'System design for the HR and payroll platform.',
      'The earned-wage wallet in NestJS: ledger balances, idempotent payouts, webhooks, reconciliation and KYC.',
      'Payroll over WhatsApp, with chatbots connected to the backend through Infobip.',
      'Admin and finance dashboards in Laravel Nova.',
    ],
    approach: [
      'The wallet is a separate NestJS service. Balances come from ledger entries, payouts are idempotent, provider webhooks are handled as events, and balances are reconciled. KYC is part of the wallet flows.',
      'The HR and payroll platform runs on Laravel, with Laravel Nova for the admin and finance dashboards that operations teams use to run payroll.',
      'Payroll also works in WhatsApp, through chatbots connected to the backend via Infobip.',
    ],
    decisions: [
      {
        title: 'The wallet as a separate service',
        body: 'All the code that moves money sits behind one boundary, where the ledger, idempotency and reconciliation rules apply to every path.',
      },
      {
        title: 'Idempotent payouts',
        body: 'With wages paid on demand, retries happen all the time. A retried payout request returns the original result, so the employee is paid once.',
      },
      {
        title: 'Payroll in WhatsApp',
        body: 'Through Infobip, payroll reached staff in an app they already use.',
      },
    ],
    tradeoffs: [
      {
        title: 'Two stacks to run',
        body: 'NestJS for the wallet and Laravel for the HR platform means two codebases with different conventions. That was the price of a clear boundary around money.',
      },
      {
        title: 'One more channel to keep correct',
        body: 'WhatsApp payroll is another client of the same backend rules, with its own message formats and failure cases to handle.',
      },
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
    sections: [
      ['context', 'The marketplace'],
      ['problem', 'Three views of one order'],
      ['approach', 'How it’s built'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'Trade-offs'],
      ['responsibility', 'What I built'],
      ['outcome', 'Status'],
    ],
    context: [
      'GidiDash is an on-demand delivery marketplace in Lagos. Customers order from local vendors (restaurants, retailers, small businesses) and independent riders deliver.',
      'Vendors get an order dashboard and itemized settlements; riders schedule their own work and get clear payouts. I built the backend.',
    ],
    problem: [
      'Every delivery involves three parties who need the same view of it: the customer who ordered, the vendor preparing it and the rider carrying it.',
      'Each change of state has to be agreed, shown live and followed by the right notification, even when a request fails halfway or the email provider is down. And every payout has to trace back to the orders behind it.',
    ],
    responsibility: [
      'The backend for the customer, vendor and rider sides of the marketplace.',
      'The order lifecycle and its transitions.',
      'Live rider tracking over WebSockets.',
      'Notification emails through a transactional outbox.',
      'Itemized vendor settlements and rider payouts.',
    ],
    approach: [
      'Orders move through an explicit lifecycle: placed, accepted by a vendor, assigned to a rider, picked up, delivered. Each transition is checked against the order’s current state, so the three sides can’t drift apart.',
      'During a delivery, the rider’s location streams to the customer and the vendor over a WebSocket connection, and the apps don’t have to poll for it.',
      'Emails go through a transactional outbox. The email event is written in the same database transaction as the order or payout change, and a separate dispatcher sends it and retries on failure. A crash or a mail-provider outage can no longer lose a notification.',
      'Vendor settlements and rider payouts are generated from the order and delivery records themselves. There is no running balance to drift.',
    ],
    decisions: [
      {
        title: 'An explicit order lifecycle',
        body: 'With one lifecycle shared by all three sides, the system can always answer “where is my order?”.',
      },
      {
        title: 'Location pushed over WebSockets',
        body: 'Each active delivery has a connection that sends updates as they happen, where polling would have every app asking the server on a timer.',
      },
      {
        title: 'The email written in the same transaction as the change',
        body: 'The outbox row commits together with the state change, so either both happen or neither does. No order changes without its notification queued.',
      },
      {
        title: 'Settlements built from orders',
        body: 'Every settlement and payout can be checked against the exact orders it came from.',
      },
    ],
    tradeoffs: [
      {
        title: 'At-least-once delivery',
        body: 'The outbox guarantees an email isn’t lost. If the dispatcher crashes after sending but before marking the row as sent, it sends again, so delivery is at-least-once and the dispatcher has to allow for that.',
      },
      {
        title: 'Connections to scale',
        body: 'Each WebSocket is a long-lived resource, and mobile networks drop. Clients have to reconnect and catch up.',
      },
      {
        title: 'Some requests get refused',
        body: 'Validating every transition means some requests are rejected, such as a rider marking an order delivered before pickup. The apps have to handle those refusals well.',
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
    sections: [
      ['context', 'Context'],
      ['responsibility', 'Scope of my work'],
      ['problem', 'Why lending leaves no room for error'],
      ['approach', 'Shared foundations'],
      ['decisions', 'Decisions'],
      ['tradeoffs', 'Trade-offs'],
      ['outcome', 'Delivered'],
    ],
    context: [
      'FracXn builds financial products for businesses in the UAE. During my contract I worked on four of them: a lending app, payroll, invoice financing and instant settlements.',
      'All four move money on behalf of customers, and all four depend on parties outside the system: banks, an open-banking provider, a payment processor, accounting software, an identity provider and external lending partners.',
    ],
    problem: [
      'Lending is a chain of commitments. An application becomes an approval, an approval becomes a disbursement, and a disbursement becomes a schedule of repayments, weekly for some products. Each step changes who owes what.',
      'If a step runs twice, stops halfway or disagrees with the bank’s records, the result is a financial error. The system had to make every step safe to retry and possible to prove afterwards.',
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
      'The lending products covered the whole lifecycle: origination, approval, disbursement and repayment. The money paths underneath all four products were built on the same foundations.',
      'Balances were kept as a ledger, calculated from recorded entries instead of stored as a number that gets overwritten. Payment APIs were idempotent, so a client retrying after a timeout got the original result back and no money moved twice. Provider webhooks were handled as events that might arrive late or more than once, and the loan and settlement flows were reconciled against the providers’ records.',
      'Identity and compliance were part of the flows themselves: UAE PASS for onboarding, and KYC across loans and settlements.',
    ],
    decisions: [
      {
        title: 'Ledger balances',
        body: 'A stored balance can drift without anyone noticing. A balance calculated from entries always matches its history, and that history is what lenders, auditors and support teams ask to see.',
      },
      {
        title: 'Idempotent payment APIs',
        body: 'A duplicate disbursement or charge after a retry is the most dangerous failure in lending. Idempotent APIs make a retry return the original result instead.',
      },
      {
        title: 'Reconciliation with banks and processors',
        body: 'They hold the other half of every transaction. Reconciling against their records means the system finds a mismatch before a customer does.',
      },
      {
        title: 'Risk scoring as a separate service',
        body: 'Lenders needed a way to assess borrower creditworthiness. It was built as a dedicated service, apart from the payment paths it informs.',
      },
    ],
    tradeoffs: [
      {
        title: 'The ledger keeps growing',
        body: 'A ledger grows faster than a balance column, and reading a balance means summing entries or keeping snapshots. That is the cost of having an audit trail.',
      },
      {
        title: 'Idempotency needs disciplined clients',
        body: 'Every payment request needs a key and a stored result, and clients have to send keys consistently. That is still far cheaper than reversing a duplicate disbursement.',
      },
      {
        title: 'Many partners, many failure modes',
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
