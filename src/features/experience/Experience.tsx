import { about } from '@/data/about'
import { certifications, earlier, education, experience } from '@/data/experience'
import { site } from '@/data/site'
import type { Credential } from '@/data/types'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Badge } from '@/components/ui/Badge'
import { JobEntry } from './JobEntry'

function CredentialGroup({ title, items }: { title: string; items: Credential[] }) {
  return (
    <>
      <h3 className="eyebrow mb-5">{title}</h3>
      <ul className="space-y-4">
        {items.map((c) => (
          <li key={c.name}>
            <p className="leading-snug text-ink">{c.name}</p>
            {(c.by || c.period) && <p className="meta mt-0.5">{[c.by, c.period].filter(Boolean).join(', ')}</p>}
          </li>
        ))}
      </ul>
    </>
  )
}

const [lede, ...rest] = about.paragraphs

export function Experience() {
  return (
    <Section id="experience" eyebrow="About & experience" title="Nine years of shipping production systems" description={lede}>
      <Reveal className="-mt-4 mb-16 max-w-3xl space-y-5">
        {rest.map((p, i) => <p key={i} className="t-body text-ink-2">{p}</p>)}
        <p className="text-ink">
          <span aria-hidden className="text-ink-3">— </span>
          {site.name}
          <span className="meta ml-2">{site.designations.join(' · ')}</span>
        </p>
      </Reveal>

      <ol className="relative ml-2 border-l border-rule-strong">
        {experience.map((job) => (
          <Reveal as="li" key={`${job.company}-${job.period}`} className="relative pb-8 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-8 h-2.5 w-2.5 rounded-full ${job.period.includes('Present') ? 'bg-accent' : 'bg-ink-3'}`}
            />
            <JobEntry job={job} current={job.period.includes('Present')} />
          </Reveal>
        ))}
      </ol>

      <div className="mt-16 grid items-start gap-5 md:grid-cols-2">
        <Reveal>
          <div className="card p-6">
            <h3 className="eyebrow mb-5">Earlier experience</h3>
            <ul className="space-y-7">
              {earlier.map((e) => (
                <li key={e.company}>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <p className="leading-snug text-ink">{e.role}</p>
                    {e.tag && <Badge tone="accent">{e.tag}</Badge>}
                  </div>
                  <p className="t-small mt-0.5 text-ink-2">
                    {e.url ? <a href={e.url} target="_blank" rel="noreferrer noopener" className="link">{e.company}</a> : e.company}
                    {e.type && ` · ${e.type}`} · <span className="meta">{e.period}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="label mr-1.5">{e.tagsLabel}</span>
                    {e.tech.map((t) => <Badge key={t}>{t}</Badge>)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="card p-6">
            <CredentialGroup title="Education" items={education} />
            <div className="mt-6 border-t border-rule pt-6">
              <CredentialGroup title="Certifications" items={certifications} />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
