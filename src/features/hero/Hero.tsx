import { hero, proofPoints, site } from '@/data/site'
import { LinkButton } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { frame } from '@/lib/layout'

/** Splits the headline so its last word can be set in italic, and its full stop in the accent. */
function Headline() {
  const words = hero.headline.split(' ')
  const last = words.pop()
  return (
    <h1 id="hero-title" className="t-h1 max-w-[14ch]">
      {words.join(' ')} <em className="italic">{last}</em>
      <span className="text-accent">.</span>
    </h1>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pb-16 pt-28 sm:pt-36 lg:pb-20">
      <div className={frame}>
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <p className="meta mb-6">
              {site.title} <span aria-hidden>·</span> {site.location} <span aria-hidden>·</span>{' '}
              <span className="text-accent">{site.availability}</span>
            </p>
            <Headline />
            <p className="t-lead mt-7 max-w-[38rem] text-ink-2">{hero.intro}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <LinkButton href="/#work">Read the case studies</LinkButton>
              <LinkButton href="/#contact" variant="line">Get in touch</LinkButton>
            </div>
          </div>

          {/* A plain portrait, printed into the page: no frame decoration, no motion. */}
          <figure className="max-w-[15rem] lg:ml-auto lg:max-w-[20rem]">
            <img
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              width={460}
              height={460}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full border border-rule-strong object-cover mix-blend-multiply dark:mix-blend-normal"
            />
            <figcaption className="meta mt-3">{site.name}</figcaption>
          </figure>
        </div>

        {/* The record in brief, set like the facts table on a case study rather than as feature bullets. */}
        <dl className="mt-14 grid border-t border-rule-strong sm:grid-cols-3 sm:gap-x-8">
          {proofPoints.map((p, i) => (
            <div key={p.label} className={cn('border-b border-rule py-4 sm:border-b-0', i === proofPoints.length - 1 && 'border-b-0')}>
              <dt className="label">{p.label}</dt>
              <dd className="t-small mt-1 text-ink">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
