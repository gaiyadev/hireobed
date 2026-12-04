import { alsoUse, capabilities } from '@/data/capabilities'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

const sentence = (items: string[]) => {
  const s = items.join('; ')
  return s.charAt(0).toUpperCase() + s.slice(1) + '.'
}

/** Set on the page, not in boxes: a rule over each discipline, like a specification. */
export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Engineering expertise"
      title="Six disciplines, and the tools I reach for in each"
      description="The tools change every few years; the disciplines don’t."
    >
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => (
          <Reveal key={c.discipline} delay={(i % 3) * 0.05} className="border-t border-rule-strong pt-5">
            <h3 className="text-[1.4rem] leading-tight tracking-[-0.01em]">{c.discipline}</h3>
            <p className="mt-2 text-ink">{c.summary}</p>
            <p className="t-small mt-3 text-ink-2">{sentence(c.practice)}</p>
            <p className="meta mt-4">{c.tools.join(' · ')}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12">
        <p className="t-small text-ink-2"><span className="label">Also:</span> {alsoUse}</p>
      </Reveal>
    </Section>
  )
}
