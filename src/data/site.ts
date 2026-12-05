import type { NavItem } from './types'

/** First year writing software professionally. Years of experience are counted from it at build time. */
const CAREER_START = 2017
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen']
const years = __BUILD_YEAR__ - CAREER_START
/** "nine", or the numeral past fifteen. */
export const yearsOfExperience = NUMBER_WORDS[years] ?? String(years)

export const site = {
  name: 'Obed Mathias Gaiya',
  shortName: 'Obed Gaiya',
  /** Post-nominal letters. Used in structured data only, not set next to the name on the page. */
  designations: ['BSc', 'ACIPM', 'CPMP', 'Dip.FM'],
  title: 'Senior Software Engineer',
  /** The live site serves from www (the bare domain redirects there), so canonical URLs use it too. */
  siteUrl: 'https://www.gaiyaobed.com.ng',
  location: 'Abuja, Nigeria',
  availability: 'Available for senior roles and contracts',
  email: 'gaiyaobed94@gmail.com',
  links: {
    /** Set to a profile URL (e.g. 'https://x.com/handle') to show an X icon. Hidden while undefined. */
    x: undefined as string | undefined,
    github: 'https://github.com/gaiyadev',
    linkedin: 'https://www.linkedin.com/in/obed-m-gaiya-128467180',
    blog: 'https://gaiyaobed.hashnode.dev',
  },
  portrait: '/portrait.jpg',
  /**
   * The downloadable CV: put the PDF at public/obed-gaiya-cv.pdf. The public version leaves out phone
   * numbers. The build fails if the file is missing (scripts/prerender.mjs), so the link can't 404.
   */
  cv: { href: '/obed-gaiya-cv.pdf', filename: 'Obed-Gaiya-CV.pdf', label: 'Download CV' },
  /** Set VITE_FORM_ENDPOINT (Formspree, Getform...). Falls back to opening the visitor's mail client. */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || undefined,
}

/** Hero copy. Written to say what the work is, not to sell it. */
export const hero = {
  headline: 'I build the systems that can’t afford to be wrong',
  intro:
    `I’m Obed Gaiya, a senior software engineer in Abuja. For ${yearsOfExperience} years I’ve designed and built backend systems for lending, payments, payroll and large-scale platforms in Nigeria and the UAE: the kind where a retried request can move money twice and a lost event means a customer never hears back. I design for those cases first.`,
}

export const nav: NavItem[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Contact', href: '/#contact' },
]

/** What a hiring manager should take away in five seconds. */
export const proofPoints = [
  { label: 'Fintech', value: 'Wallets, ledgers, lending, payments and open banking in Nigeria and the UAE' },
  { label: 'Architecture', value: 'Re-engineered WorkNation’s backend and frontend into microservices, plus a large-scale data migration' },
  { label: 'Leadership', value: 'Led a team of seven to eight engineers through WorkNation’s rebuild into microservices' },
]
