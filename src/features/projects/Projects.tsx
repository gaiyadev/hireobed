import { caseStudies } from '@/data/caseStudies'
import { Section } from '@/components/ui/Section'
import { CaseStudyCard } from './ProjectCard'
import { OpenSource } from './OpenSource'

const count = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][caseStudies.length] ?? String(caseStudies.length)

export function Projects() {
  return (
    <Section
      id="work"
      head="Selected work"
      aside={`${count} case studies`}
      major
      title="Systems I’ve designed, built or led"
      description="Each one written up as a case study: the problem, what I built, the decisions and what they cost."
    >
      {/* One grid for all the work: the lead case spans the row, the rest sit two by two. */}
      <div className="grid gap-6 md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <div key={c.slug} className={i === 0 ? 'md:col-span-2' : undefined}>
            <CaseStudyCard c={c} wide={i === 0} />
          </div>
        ))}
      </div>

      <OpenSource />
    </Section>
  )
}
