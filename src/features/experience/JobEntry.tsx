import type { Job } from '@/data/types'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'

export function JobEntry({ job, current }: { job: Job; current?: boolean }) {
  const domain = job.domain ?? (job.fintech ? 'Fintech' : undefined)
  return (
    <div className={cn('card p-6 sm:p-7', job.fintech && '!border-accent/30')}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-[1.45rem] leading-tight tracking-[-0.01em]">{job.role}</h3>
        {job.type && <Badge tone={current ? 'accent' : 'neutral'}>{job.type}</Badge>}
        {domain && <Badge tone="accent">{domain}</Badge>}
      </div>
      <p className="mt-1 text-ink-2">
        {job.url ? (
          <a href={job.url} target="_blank" rel="noreferrer noopener" className="link">{job.company}</a>
        ) : job.company}
        {job.location && ` · ${job.location}`} · <span className="meta">{job.period}</span>
      </p>

      {job.summary && <p className="t-small mt-4 text-ink">{job.summary}</p>}

      {job.highlights && (
        <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-4">
          {job.highlights.map((h) => (
            <div key={h.label} className="flex flex-col bg-paper px-4 py-3">
              <dd className="order-1 text-[1.5rem] leading-none tracking-[-0.02em] text-accent">{h.value}</dd>
              <dt className="meta order-2 mt-1.5">{h.label}</dt>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-5 space-y-3">
        {job.points.map((p) => (
          <li key={p.lead} className="t-small flex gap-3 text-ink-2">
            <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span><span className="text-ink">{p.lead}.</span> {p.text}</span>
          </li>
        ))}
      </ul>

      {job.capabilities && (
        <div className="mt-5 border-t border-rule pt-4">
          <p className="eyebrow mb-2.5">Money-safety built</p>
          <div className="flex flex-wrap gap-1.5">{job.capabilities.map((c) => <Badge key={c} tone="accent">{c}</Badge>)}</div>
        </div>
      )}

      <div className={cn('flex flex-wrap items-center gap-1.5', job.capabilities ? 'mt-4' : 'mt-5 border-t border-rule pt-4')}>
        <span className="label mr-1.5">Stack</span>
        {job.tech.map((t) => <Badge key={t}>{t}</Badge>)}
      </div>
    </div>
  )
}
