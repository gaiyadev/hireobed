import { philosophy } from '@/data/philosophy'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'

// The lead's first sentence becomes the pull quote; the rest introduces the section.
const [quote, ...rest] = philosophy.lead.split(/(?<=\.)\s+/)

export function Philosophy() {
  return (
    <Section
      id="engineering"
      eyebrow="Engineering philosophy"
      title={philosophy.title}
      description={rest.join(' ')}
      className="bg-paper-2/50"
    >
      <ol className="grid gap-x-16 md:grid-cols-2">
        {philosophy.principles.map((p, i) => (
          <Reveal as="li" key={p.title} delay={(i % 2) * 0.06} className="flex gap-5 border-t border-rule py-8">
            <span className="meta pt-1.5 text-accent">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-[1.45rem] leading-tight tracking-[-0.01em]">{p.title}</h3>
              <p className="t-small mt-2 text-ink-2">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <Reveal className="mt-14">
        <blockquote className="t-h3 max-w-3xl border-l-2 border-accent pl-6 italic">“{quote}”</blockquote>
      </Reveal>
    </Section>
  )
}
