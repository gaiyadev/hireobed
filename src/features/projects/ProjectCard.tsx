import { ArrowUpRight } from 'lucide-react'
import type { CaseStudy, Project } from '@/data/types'
import { Badge } from '@/components/ui/Badge'
import { Link } from '@/lib/router'
import { cn } from '@/lib/cn'
import { ProjectArt } from './ProjectArt'

/** A case study: the whole card opens its write-up. */
export function CaseStudyCard({ c, wide }: { c: CaseStudy; wide?: boolean }) {
  return (
    <article className={cn('card group relative flex h-full flex-col overflow-hidden hover:!border-accent/40', wide && 'md:flex-row')}>
      <ProjectArt
        name={c.company}
        image={c.image}
        className={cn('border-b border-rule', wide && 'md:aspect-auto md:w-[55%] md:shrink-0 md:border-b-0 md:border-r')}
      />
      <div className={cn('flex flex-1 flex-col p-6 sm:p-7', wide && 'md:p-9')}>
        <p className="meta">
          Case {c.number} · {c.kicker} · {c.period}
        </p>
        <h3 className="mt-3 text-[1.6rem] leading-[1.12] tracking-[-0.012em]">{c.title}</h3>
        <p className="mt-1 text-accent">{c.company}</p>
        <p className="t-small mt-3 flex-1 text-ink-2">{c.teaser}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {c.stack.map((t) => <Badge key={t}>{t}</Badge>)}
        </div>
        <Link
          href={`/work/${c.slug}`}
          className="mt-6 inline-flex items-center gap-2 self-start font-mono text-[0.8rem] text-ink transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
        >
          Read the case study<span className="sr-only">: {c.title}</span> <span aria-hidden className="arrow">→</span>
        </Link>
      </div>
    </article>
  )
}

/** Other work: no write-up, so the card links out to the live product. */
export function ProjectCard({ p, meta }: { p: Project; meta: string }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <ProjectArt name={p.name} image={p.image ? { src: p.image } : undefined} className="border-b border-rule" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.45rem] leading-tight tracking-[-0.01em]">{p.name}</h3>
        <p className="mt-1 text-accent">{p.tagline}</p>
        <p className="t-small mt-3 flex-1 text-ink-2">{p.description}</p>
        <p className="meta mt-4">{meta}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <Badge key={t}>{t}</Badge>)}
        </div>
        {p.live && (
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-1.5 self-start font-mono text-[0.8rem] text-ink transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
          >
            Visit {p.live.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
            <ArrowUpRight size={15} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  )
}
