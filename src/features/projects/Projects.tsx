import { caseStudies } from '@/data/caseStudies'
import { projects } from '@/data/projects'
import { otherWork } from '@/data/workIndex'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { CaseStudyCard, ProjectCard } from './ProjectCard'
import { OpenSource } from './OpenSource'

// The rest of the work, in the order of the work index, with card details from projects.ts.
const more = otherWork.flatMap((w) => {
  const p = projects.find((x) => x.name === w.name)
  return p ? [{ p, meta: `${w.role}, ${w.period}` }] : []
})

export function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Systems I’ve designed, built or led"
      description="Three have full case studies: the problem, what I built, the decisions and what they cost. The rest link to the live products."
    >
      {/* One grid for all the work: the lead case spans the row, then everything sits two by two. */}
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 0.08} className={i === 0 ? 'md:col-span-2' : undefined}>
            <CaseStudyCard c={c} wide={i === 0} />
          </Reveal>
        ))}
        {more.map(({ p, meta }, i) => (
          <Reveal key={p.slug} delay={((i + 1) % 2) * 0.08}>
            <ProjectCard p={p} meta={meta} />
          </Reveal>
        ))}
      </div>

      <OpenSource />

      <Reveal className="mt-16 flex justify-center">
        <LinkButton href="/#contact" variant="line">
          Discuss a project <span aria-hidden className="arrow">→</span>
        </LinkButton>
      </Reveal>
    </Section>
  )
}
