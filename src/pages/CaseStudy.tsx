import type { ReactNode } from 'react'
import { caseStudies, caseStudyBySlug } from '@/data/caseStudies'
import type { CaseStudy as CaseStudyData, TitledNote } from '@/data/types'
import { site } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { Link } from '@/lib/router'
import { usePageMeta } from '@/lib/meta'
import { frame, grid } from '@/lib/layout'
import { cn } from '@/lib/cn'
import { NotFound } from './NotFound'

/** A section of the article: its label sits in the margin and stays in view while you read. */
function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal as="section" className={cn(grid, 'gap-y-4 border-t border-rule py-12 sm:py-14')}>
      <h2 className="label lg:sticky lg:top-24 lg:col-span-3 lg:self-start">{label}</h2>
      <div className="lg:col-span-7 lg:col-start-4">{children}</div>
    </Reveal>
  )
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-[62ch] space-y-5">
      {paragraphs.map((p, i) => <p key={i} className="t-body">{p}</p>)}
    </div>
  )
}

function Notes({ items }: { items: TitledNote[] }) {
  return (
    <ol className="max-w-[62ch] space-y-9">
      {items.map((d, i) => (
        <li key={d.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
          <span className="meta pt-[0.45rem]">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="t-h3">{d.title}</h3>
            <p className="t-body mt-2 text-ink-2">{d.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function Dashes({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[62ch] space-y-3">
      {items.map((t) => (
        <li key={t} className="t-body grid grid-cols-[1.25rem_1fr]">
          <span aria-hidden className="text-ink-3">–</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function Facts({ c }: { c: CaseStudyData }) {
  const rows: Array<[string, ReactNode]> = [
    ['Company', c.companyUrl ? <a href={c.companyUrl} target="_blank" rel="noreferrer noopener" className="link">{c.company}</a> : c.company],
    ...(c.live
      ? ([[
          'Live site',
          <a href={c.live} target="_blank" rel="noreferrer noopener" className="link">
            {c.live.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} <span aria-hidden>↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>,
        ]] as Array<[string, ReactNode]>)
      : []),
    ['Role', c.role],
    ['Period', c.period],
    ...(c.location ? ([['Location', c.location]] as Array<[string, ReactNode]>) : []),
    ...(c.team ? ([['Team', c.team]] as Array<[string, ReactNode]>) : []),
    ['Stack', c.stack.join(', ')],
  ]
  return (
    <dl className="border-t border-rule">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6rem_1fr] gap-x-4 border-b border-rule py-2.5">
          <dt className="label pt-[0.15rem]">{k}</dt>
          <dd className="t-small">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CaseStudy({ slug }: { slug: string }) {
  const c = caseStudyBySlug(slug)
  usePageMeta({
    title: c ? `${c.title} · Case study · ${site.shortName}` : `Page not found · ${site.shortName}`,
    description: c?.dek ?? '',
    path: `/work/${slug}`,
  })
  if (!c) return <NotFound />

  const i = caseStudies.indexOf(c)
  const next = caseStudies[(i + 1) % caseStudies.length]

  return (
    <article id="top" aria-labelledby="case-title" className="pb-24 pt-28 sm:pt-36">
      <div className={frame}>
        <Link href="/#work" className="meta link">
          <span aria-hidden>←</span> Selected work
        </Link>

        <header className={cn(grid, 'mt-10 gap-y-12')}>
          <div className="lg:col-span-8">
            <p className="label">Case {c.number} <span aria-hidden>·</span> {c.kicker}</p>
            <h1 id="case-title" className="t-h1 mt-6">{c.title}</h1>
            <p className="t-lead mt-8 max-w-[44ch] text-ink-2">{c.dek}</p>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 lg:self-end"><Facts c={c} /></div>
        </header>

        {c.image && (
          <figure className="mt-16 sm:mt-20">
            <img
              src={c.image.src}
              srcSet={c.image.src2x ? `${c.image.src} 800w, ${c.image.src2x} 1600w` : undefined}
              sizes="(min-width: 1344px) 1248px, 100vw"
              alt={`Screenshot of the ${c.company} website`}
              width={800}
              height={500}
              decoding="async"
              className="aspect-[16/9] w-full border border-rule object-cover object-top grayscale transition duration-700 hover:grayscale-0"
            />
            <figcaption className="meta mt-3">{c.image.caption}</figcaption>
          </figure>
        )}

        {c.figures && (
          <dl className="mt-16 grid grid-cols-2 border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
            {c.figures.map((f) => (
              <div key={f.label} className="flex flex-col border-b border-rule py-6 pr-4">
                <dt className="meta order-2 mt-2">{f.label}</dt>
                <dd className="order-1 text-[clamp(2.2rem,1.6rem+2vw,3.2rem)] leading-none tracking-[-0.03em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-16">
          <Block label="Context"><Prose paragraphs={c.context} /></Block>
          <Block label="The problem"><Prose paragraphs={c.problem} /></Block>
          <Block label="My responsibility"><Dashes items={c.responsibility} /></Block>
          <Block label="Technical approach"><Prose paragraphs={c.approach} /></Block>
          <Block label="Engineering decisions"><Notes items={c.decisions} /></Block>
          <Block label="Challenges and trade-offs"><Notes items={c.tradeoffs} /></Block>
          <Block label="Outcome"><Dashes items={c.outcome} /></Block>
        </div>

        {next && next !== c && (
          <nav aria-label="More case studies" className="mt-12 border-t border-rule-strong pt-8">
            <p className="label">Next case study</p>
            <Link href={`/work/${next.slug}`} className="group mt-5 block">
              <span className="meta">Case {next.number} · {next.kicker}</span>
              <span className="t-h2 mt-3 block max-w-[22ch] transition-colors group-hover:text-accent">
                {next.title} <span aria-hidden className="arrow">→</span>
              </span>
            </Link>
          </nav>
        )}
      </div>
    </article>
  )
}
