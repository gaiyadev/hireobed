import { stack } from '@/data/stack'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { TechIcon } from '@/components/ui/TechIcon'

export function Stack() {
  return (
    <Section id="stack" eyebrow="Technology" title="The tools I build with">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {stack.map((cat, i) => (
          <Reveal key={cat.name} delay={(i % 3) * 0.06}>
            <div className="card h-full p-6">
              <h3 className="eyebrow mb-5">{cat.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((it) => (
                  <li key={it.name} className="flex items-center gap-2 rounded-md border border-rule bg-paper px-3 py-1.5 text-[0.95rem]">
                    <TechIcon slug={it.slug} glyph={it.glyph} />
                    {it.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
