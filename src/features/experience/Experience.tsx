import { about } from '@/data/about'
import { certifications, earlier, education, experience } from '@/data/experience'
import { site, yearsOfExperience } from '@/data/site'
import type { Credential } from '@/data/types'
import { Section } from '@/components/ui/Section'
import { Link } from '@/lib/router'
import { cn } from '@/lib/cn'

interface Row {
  period: string
  role: string
  company: string
  url?: string
  terms: string
  caseStudy?: string
}

// One record for every role, most recent first. The detail lives in the case studies, not here.
const rows: Row[] = [
  ...experience.map((j) => ({
    period: j.period,
    role: j.role,
    company: j.company,
    url: j.url,
    terms: [j.type, j.domain ?? (j.fintech ? 'Fintech' : undefined)].filter(Boolean).join(', '),
    caseStudy: j.caseStudy,
  })),
  ...earlier.map((e) => ({
    period: e.period,
    role: e.role,
    company: e.company,
    url: e.url,
    terms: [e.type, e.tag].filter(Boolean).join(', '),
  })),
]

const cols = 'lg:grid-cols-[8.5rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.9fr)_7.5rem]'

function Credentials({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div>
      <h3 className="label">{title}</h3>
      <ul className="mt-4 space-y-4">
        {items.map((c) => (
          <li key={c.name}>
            <p className="leading-snug text-ink">{c.name}</p>
            {(c.by || c.period) && <p className="meta mt-0.5">{[c.by, c.period].filter(Boolean).join(', ')}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const [lede, ...rest] = about.paragraphs

/** Year of the earliest role, from the record itself. */
const first = Math.min(...rows.map((r) => parseInt(r.period, 10)).filter(Number.isFinite))

export function Experience() {
  return (
    <Section id="experience" head="About & experience" aside={`${first} – present`} title={`${upperFirst(yearsOfExperience)} years of shipping production systems`} description={lede}>
      <div className="-mt-4 mb-16 max-w-3xl space-y-5">
        {rest.map((p, i) => <p key={i} className="t-body text-ink-2">{p}</p>)}
        <p className="text-ink">
          <span aria-hidden className="text-ink-3">— </span>
          {site.name}
        </p>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="label">The record</h3>
          <a href={site.cv.href} download={site.cv.filename} className="link font-mono text-[0.78rem] text-ink">
            {site.cv.label} (PDF)
          </a>
        </div>
        <div aria-hidden className={cn('mt-3 hidden gap-x-6 border-y border-rule-strong py-2 lg:grid', cols)}>
          {['Period', 'Role', 'Organisation', 'Terms', ''].map((h) => <span key={h} className="label text-[0.9rem]">{h}</span>)}
        </div>
        <ul className="mt-3 border-t border-rule-strong lg:mt-0 lg:border-t-0">
          {rows.map((r) => (
            <li key={`${r.company}-${r.period}`} className={cn('grid gap-x-6 gap-y-1 border-b border-rule py-4 lg:items-baseline', cols)}>
              <span className="meta">{r.period}</span>
              <span className="text-[1.12rem] leading-snug text-ink">{r.role}</span>
              <span className="t-small text-ink-2">
                {r.url ? <a href={r.url} target="_blank" rel="noreferrer noopener" className="link">{r.company}</a> : r.company}
                <span className="text-ink-3 lg:hidden">{r.terms && ` · ${r.terms}`}</span>
              </span>
              <span className="t-small hidden text-ink-3 lg:block">{r.terms}</span>
              <span className="lg:text-right">
                {r.caseStudy && (
                  <Link href={`/work/${r.caseStudy}`} className="link font-mono text-[0.78rem] text-ink">
                    Case study<span className="sr-only">: {r.company}</span> <span aria-hidden className="arrow">→</span>
                  </Link>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <Credentials title="Education" items={education} />
        <Credentials title="Certifications" items={certifications} />
      </div>
    </Section>
  )
}
