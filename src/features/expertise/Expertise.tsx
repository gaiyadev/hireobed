import { alsoUse, capabilities } from '@/data/capabilities'
import { Section } from '@/components/ui/Section'

const sentence = (items: string[]) => {
  const s = items.join('; ')
  return s.charAt(0).toUpperCase() + s.slice(1) + '.'
}

/** The disciplines the work is built on get the space; the rest of the stack fits in one line. */
const DEEP = 3
const deep = capabilities.slice(0, DEEP)
const rest = capabilities.slice(DEEP)
/** Disciplines with grouped tools get their own block; the others are a line each. */
const grouped = rest.filter((c) => c.groups)
const broad = rest.filter((c) => !c.groups)

export function Expertise() {
  return (
    <Section id="expertise" head="Expertise" title="Backend first, and the rest of the stack when the product needs it">
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
        {deep.map((c) => (
          <div key={c.discipline} className="border-t border-rule-strong pt-5">
            <h3 className="text-[1.4rem] leading-tight tracking-[-0.01em]">{c.discipline}</h3>
            <p className="mt-2 text-ink">{c.summary}</p>
            <p className="t-small mt-3 text-ink-2">{sentence(c.practice)}</p>
            <p className="meta mt-4">{c.tools.join(' · ')}</p>
          </div>
        ))}
      </div>
      {grouped.map((c) => (
        <div key={c.discipline} className="mt-12 border-t border-rule-strong pt-5">
          <h3 className="text-[1.4rem] leading-tight tracking-[-0.01em]">{c.discipline}</h3>
          <p className="mt-2 text-ink">{c.summary}</p>
          <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2 md:grid-cols-3">
            {c.groups?.map(([kind, tools]) => (
              <div key={kind}>
                <dt className="label">{kind}</dt>
                <dd className="meta mt-1 !text-ink">{tools.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <dl className="mt-12 max-w-4xl space-y-3 border-t border-rule pt-5">
        {broad.map((c) => (
          <div key={c.discipline} className="grid gap-x-6 sm:grid-cols-[13rem_1fr]">
            <dt className="label">{c.discipline}</dt>
            <dd className="t-small text-ink-2">{c.tools.join(', ')}</dd>
          </div>
        ))}
        <div className="grid gap-x-6 sm:grid-cols-[13rem_1fr]">
          <dt className="label">Also</dt>
          <dd className="t-small text-ink-2">{alsoUse}</dd>
        </div>
      </dl>
    </Section>
  )
}
