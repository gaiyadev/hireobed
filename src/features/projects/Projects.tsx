import { caseStudies } from '@/data/caseStudies'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { CaseStudyCard } from './ProjectCard'
import { OpenSource } from './OpenSource'

export function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Systems I’ve designed, built or led"
      description="Each one written up as a case study: the problem, what I built, the decisions and what they cost."
    >
      {/* One grid for all the work: the lead case spans the row, the rest sit two by two. */}
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 0.08} className={i === 0 ? 'md:col-span-2' : undefined}>
            <CaseStudyCard c={c} wide={i === 0} />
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
