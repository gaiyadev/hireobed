import { earlierWriting, series } from '@/data/writing'
import { site } from '@/data/site'
import { Section } from '@/components/ui/Section'
import { FlowDiagram } from './FlowDiagram'

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// The introduction first, then the numbered parts.
const entries = [
  ...(series.intro ? [{ p: series.intro, label: 'Intro' }] : []),
  ...series.parts.map((p, i) => ({ p, label: `Part ${String(i + 1).padStart(2, '0')}` })),
]
// When every post carries the same date (they were published together), the dates say nothing.
const showDates = new Set(entries.map((e) => e.p.date)).size > 1

export function Writing() {
  return (
    <Section
      id="writing"
      head="Writing"
      aside="An ongoing series"
      title={series.title}
      description={<p className="border-l-2 border-accent pl-5">{series.standfirst}</p>}
    >
      <div className="border-y border-rule-strong py-6 sm:py-8">
        <FlowDiagram />
      </div>

      {/* The parts as a table of contents, ruled like the record of roles. */}
      <ol className="mt-12 border-t border-rule-strong">
        {entries.map(({ p, label }) => (
          <li key={p.url}>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-1 border-b border-rule py-4 sm:grid-cols-[4.5rem_1fr_auto] sm:items-baseline"
            >
              <span className="meta text-accent">{label}</span>
              <span className="text-[1.12rem] leading-snug tracking-[-0.005em] transition-colors group-hover:text-accent">
                {p.title}
              </span>
              <span className="meta col-start-2 sm:col-start-3 sm:text-right">
                {p.minutes} min{showDates ? ` · ${p.date}` : ''} <span aria-hidden className="arrow-ne inline-block">↗</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid items-start gap-x-12 gap-y-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="border-t border-rule-strong pt-4">
            <h3 className="label">Coming next in the series</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
              {series.upcoming.map((t) => (
                <li key={t} className="t-small text-ink-2">{upper(t)}</li>
              ))}
            </ul>
            <a
              href={series.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-7 inline-flex items-center gap-3 border-b border-rule-strong pb-1 font-mono text-[0.8rem] transition-colors hover:border-accent hover:text-accent"
            >
              Read the series <span aria-hidden className="arrow">→</span>
            </a>
          </div>
        </div>

        <div>
          <div className="border-t border-rule-strong pt-4">
            <h3 className="label">Earlier writing</h3>
            <ul className="mt-5 space-y-4">
              {earlierWriting.map((a) => (
                <li key={a.url}>
                  <a href={a.url} target="_blank" rel="noreferrer noopener" className="group block">
                    <span className="t-small block leading-snug text-ink transition-colors group-hover:text-accent">{a.title}</span>
                    <span className="meta">{a.date}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={site.links.blog} target="_blank" rel="noreferrer noopener" className="link t-small mt-5 inline-block text-ink-2">
              Everything else at gaiyaobed.hashnode.dev
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
