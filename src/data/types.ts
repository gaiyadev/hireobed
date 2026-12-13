export interface NavItem { label: string; href: string }

/** A project in the "Other work" index (and the source data for case studies). */
export interface Project {
  slug: string
  name: string
  tagline: string
  description: string
  /** The business problem the product solves. */
  problem: string
  role: string
  /** Set false until you have verified the details. */
  verified: boolean
  tech: string[]
  /** High-level architecture notes: only what you can stand behind. */
  architecture: string[]
  challenges: string[]
  solutions: string[]
  impact: string[]
  github?: string
  live?: string
  image?: string
}

export interface TitledNote { title: string; body: string }

export type CaseSection = 'context' | 'problem' | 'responsibility' | 'approach' | 'decisions' | 'tradeoffs' | 'outcome'

/** Long-form case study. Every statement must trace back to the CV or to facts the owner supplied. */
export interface CaseStudy {
  slug: string
  number: string
  /** Short domain line shown above the title. */
  kicker: string
  company: string
  companyUrl?: string
  /** The product's public site. */
  live?: string
  title: string
  /** One-sentence summary under the title. */
  dek: string
  role: string
  period: string
  /** Omit when it isn't on record. */
  location?: string
  team?: string
  stack: string[]
  /** Plate image in /public with a caption saying exactly what it shows. */
  image?: { src: string; src2x?: string; caption: string }
  /** Which sections the write-up has, in what order, under what heading. Each project tells its own story. */
  sections: Array<[CaseSection, string]>
  context: string[]
  problem: string[]
  responsibility: string[]
  approach: string[]
  decisions: TitledNote[]
  tradeoffs: TitledNote[]
  /** Omit when it would only repeat the approach or the figures. */
  outcome?: string[]
  /** Verified figures, shown large. Only numbers from the CV. */
  figures?: Array<{ value: string; label: string }>
  /** Shown on the homepage teaser. */
  teaser: string
}


export interface Capability {
  discipline: string
  summary: string
  practice: string[]
  tools: string[]
  /** Tools by kind, for a discipline shown as its own labelled block. */
  groups?: Array<[string, string[]]>
}

export interface Article {
  title: string
  url: string
  date: string
  minutes?: number
  note?: string
}

export interface JobPoint {
  /** Short bold lead-in, e.g. "Duplicate-proof payments". */
  lead: string
  text: string
}

export interface Job {
  role: string
  company: string
  url?: string
  location: string
  period: string
  /** e.g. "Contract" or "Full time". */
  type?: string
  /** One line on what the product is and why it mattered. */
  summary?: string
  fintech?: boolean
  /** Domain shown in the experience record. Defaults to "Fintech" for fintech roles. */
  domain?: string
  /** Slug of the case study written about this role, if any. */
  caseStudy?: string
  capabilities?: string[]
  /** Verified, measurable results only. Never add a number you cannot defend. */
  highlights?: Array<{ value: string; label: string }>
  points: JobPoint[]
  tech: string[]
}

export interface EarlierRole {
  role: string
  company: string
  url?: string
  type?: string
  /** e.g. "Training" or "Internship". */
  tag?: string
  period: string
  /** "Stack" for engineering roles, "Taught" for instructor roles. */
  tagsLabel: 'Stack' | 'Taught'
  tech: string[]
}

/** One education or certification entry. Omit `by` / `period` when unknown. */
export interface Credential {
  name: string
  by?: string
  period?: string
}

export interface OpenSourceProject {
  name: string
  description: string
  tech: string[]
  links: Array<{ label: string; href: string; kind: 'github' | 'registry' }>
}
