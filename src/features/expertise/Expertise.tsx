import { Box, Database, Layers, Network, Server, Smartphone, type LucideIcon } from 'lucide-react'
import { alsoUse, capabilities } from '@/data/capabilities'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

/** One icon per discipline, in the order of capabilities.ts. */
const icons: LucideIcon[] = [Server, Network, Database, Layers, Smartphone, Box]

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Engineering expertise"
      title="Six disciplines, and the tools I reach for in each"
      description="The tools change every few years; the disciplines don’t."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => {
          const Icon = icons[i] ?? Server
          return (
            <Reveal key={c.discipline} delay={(i % 3) * 0.05}>
              <div className="card group flex h-full flex-col p-7">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-rule bg-paper text-accent transition-colors group-hover:border-accent/50">
                  <Icon size={20} strokeWidth={1.6} aria-hidden />
                </div>
                <h3 className="text-[1.45rem] leading-tight tracking-[-0.01em]">{c.discipline}</h3>
                <p className="t-small mt-2 text-ink-2">{c.summary}</p>
                <ul className="mt-5 flex-1 space-y-2 border-t border-rule pt-5">
                  {c.practice.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[0.95rem] leading-snug text-ink-2">
                      <span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{p.charAt(0).toUpperCase() + p.slice(1)}</span>
                    </li>
                  ))}
                </ul>
                <p className="meta mt-5">{c.tools.join(' · ')}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
      <Reveal className="mt-8">
        <p className="t-small text-ink-2"><span className="label">Also:</span> {alsoUse}</p>
      </Reveal>
    </Section>
  )
}
