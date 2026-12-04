import { ArrowUpRight, Check } from 'lucide-react'
import { earlierWriting, series } from '@/data/writing'
import { site } from '@/data/site'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { FlowDiagram } from './FlowDiagram'

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function Writing() {
  return (
    <Section
      id="writing"
      eyebrow="Writing · an ongoing series"
      title={series.title}
      description={<p className="italic">“{series.standfirst}”</p>}
      className="bg-paper-2/50"
    >
      <Reveal>
        <div className="card p-5 sm:p-8">
          <FlowDiagram />
        </div>
      </Reveal>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {series.parts.map((p, i) => (
          <Reveal as="li" key={p.url} delay={(i % 4) * 0.04}>
            <a href={p.url} target="_blank" rel="noreferrer noopener" className="card group flex h-full flex-col p-5">
              <span className="meta text-accent">Part {String(i + 1).padStart(2, '0')}</span>
              <span className="mt-2 flex-1 text-[1.12rem] leading-snug tracking-[-0.005em] transition-colors group-hover:text-accent">
                {p.title}
              </span>
              <span className="meta mt-4 flex items-center justify-between gap-2">
                {p.note ? `${p.note} · ` : ''}{p.minutes} min · {p.date}
                <ArrowUpRight size={15} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        ))}
      </ol>

      <div className="mt-12 grid items-start gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <div className="card p-7">
            <h3 className="eyebrow">Coming next in the series</h3>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {series.upcoming.map((t) => (
                <li key={t} className="t-small flex gap-3 text-ink-2">
                  <Check size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                  {upper(t)}
                </li>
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
        </Reveal>

        <Reveal delay={0.06}>
          <div className="card p-7">
            <h3 className="eyebrow">Earlier writing</h3>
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
        </Reveal>
      </div>
    </Section>
  )
}
