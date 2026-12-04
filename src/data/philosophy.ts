import type { Principle } from './types'

export const philosophy = {
  title: 'How I approach a system',
  lead:
    'Most of the work in a reliable system is invisible. It’s in deciding what happens when a request is retried, when a provider sends the same webhook twice, or when a process stops halfway through a write. Those decisions shape the design more than any framework does.',
  principles: [
    {
      title: 'Design for the paths that aren’t in the demo',
      body: 'The happy path works in a demo. Production is mostly the other paths: timeouts, duplicates, partial failures, slow partners. I write those down before I write the code, because they decide the design.',
    },
    {
      title: 'Protect the integrity of the data',
      body: 'Money and records should never depend on timing or luck. I keep balances as a ledger of entries rather than a number that gets overwritten, make writes idempotent so a retry can’t charge twice, and treat the database as the one source of truth.',
    },
    {
      title: 'Understand the business before the implementation',
      body: 'A loan disbursement, a payroll run and money sprayed at a party are all “transactions”, but they fail in different ways and matter to people for different reasons. I start with how the business works and what a mistake would cost.',
    },
    {
      title: 'Treat failure as a normal state',
      body: 'Every external call eventually times out and every queue eventually redelivers. I make operations safe to repeat, reconcile against the provider’s records, and use patterns like the transactional outbox so a crash can’t quietly lose work.',
    },
    {
      title: 'Make trade-offs on purpose',
      body: 'No architecture is free. Microservices bought WorkNation reliability and faster deploys at the cost of more moving parts; a ledger costs extra rows for a history you can audit. I’d rather name the cost up front than discover it in an incident.',
    },
    {
      title: 'Build what the next engineer can change',
      body: 'Code is read far more often than it’s written. At WorkNation, code review standards cut defects by 30%. Clear boundaries, plain naming and careful tests around the money paths keep a system changeable years later.',
    },
  ] satisfies Principle[],
}
