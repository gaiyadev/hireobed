import { Check } from 'lucide-react'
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
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden />

      <div className={cn(frame, 'relative')}>
        <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <p className="meta mb-6">
              {site.location}. Working with teams anywhere <span aria-hidden>·</span>{' '}
              <span className="text-accent">{site.availability}</span>
            </p>
            <p className="eyebrow mb-5">{site.title} · Backend &amp; distributed systems · Fintech</p>
            <Headline />
            <p className="t-lead mt-7 max-w-[38rem] text-ink-2">{hero.intro}</p>

            <ul className="mt-7 max-w-[38rem] space-y-2.5">
              {proofPoints.map((p) => (
                <li key={p} className="t-small flex gap-3 text-ink">
                  <Check size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
              <LinkButton href="/#contact">
                Get in touch <span aria-hidden className="arrow">→</span>
              </LinkButton>
              <LinkButton href="/#work" variant="line">
                Read the case studies <span aria-hidden className="arrow">→</span>
              </LinkButton>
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
            <figcaption className="meta mt-3">{site.name}, {site.designations.join(', ')}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
