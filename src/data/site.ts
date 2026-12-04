import type { NavItem } from './types'

export const site = {
  name: 'Obed Mathias Gaiya',
  shortName: 'Obed Gaiya',
  /** Post-nominal letters, shown after the full name. */
  designations: ['BSC', 'ACIPM', 'CPMP', 'Dip.FM'],
  title: 'Senior Software Engineer',
  positioning: 'Backend & Distributed Systems · Fintech',
  /** The live site serves from www (the bare domain redirects there), so canonical URLs use it too. */
  siteUrl: 'https://www.gaiyaobed.com.ng',
  location: 'Abuja, Nigeria',
  availability: 'Available for senior roles and contracts',
  email: 'gaiyaobed94@gmail.com',
  whatsapp: 'https://wa.me/2347058149795',
  phone: '+234 705 814 9795',
  links: {
    /** Set to a profile URL (e.g. 'https://x.com/handle') to show an X icon. Hidden while undefined. */
    x: undefined as string | undefined,
    github: 'https://github.com/gaiyadev',
    linkedin: 'https://www.linkedin.com/in/obed-m-gaiya-128467180',
    blog: 'https://gaiyaobed.hashnode.dev',
  },
  portrait: '/portrait.jpg',
  /** Set VITE_FORM_ENDPOINT (Formspree, Getform...). Falls back to opening the visitor's mail client. */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || undefined,
}

/** Hero copy. Written to say what the work is, not to sell it. */
export const hero = {
  headline: 'I build the systems that can’t afford to be wrong',
  intro:
    'I’m Obed Gaiya, a senior software engineer in Abuja. For nine years I’ve designed and built backend systems for lending, payments, payroll and large-scale platforms in Nigeria and the UAE: the kind where a retried request can move money twice and a lost event means a customer never hears back. I design for those cases first.',
  facts: [
    { label: 'Currently', value: 'Backend engineer (contract) on GidiDash and Propmo' },
    { label: 'Focus', value: 'Backend, distributed systems, fintech' },
    { label: 'Based in', value: 'Abuja, Nigeria. Working with teams anywhere' },
    { label: 'Available', value: 'For senior engineering roles and contracts' },
  ],
}

export const nav: NavItem[] = [
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Work', href: '/#work' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

/** Facts taken directly from the CV. Do not add numbers that are not in your own records. */
export const credibility = [
  { value: '9+', label: 'Years building software' },
  { value: '100K+', label: 'Requests/sec scaled at WorkNation' },
  { value: '99.9%', label: 'Platform uptime' },
  { value: 'NG + UAE', label: 'Fintech delivered in two markets' },
]

/** What a hiring manager should take away in five seconds. */
export const proofPoints = [
  'Fintech: wallets, ledgers, lending, payments and open banking in Nigeria and the UAE',
  'Scale: 100K+ requests per second at 99.9% uptime',
  'Reliability: idempotent payments, transactional outbox, reconciliation',
]
