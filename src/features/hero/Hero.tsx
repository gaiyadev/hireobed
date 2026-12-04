import { Check, MapPin } from 'lucide-react'
import { credibility, hero, proofPoints, site } from '@/data/site'
import { LinkButton } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { cn } from '@/lib/cn'
import { frame } from '@/lib/layout'
import { HeroVisual } from './HeroVisual'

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
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden />

      <div className={cn(frame, 'relative')}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="pill pill-accent gap-2 !py-1 !text-[0.72rem]">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </span>
              <span className="meta inline-flex items-center gap-1.5">
                <MapPin size={13} aria-hidden />
                {site.location}. Working with teams anywhere
              </span>
            </div>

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
            <div className="mt-8"><SocialLinks /></div>
          </div>

          <HeroVisual />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule lg:mt-20 lg:grid-cols-4">
          {credibility.map((c) => (
            <div key={c.label} className="flex flex-col bg-card p-5 sm:p-6">
              <dt className="meta order-2 mt-1.5">{c.label}</dt>
              <dd className="order-1 text-[clamp(1.9rem,1.5rem+1.2vw,2.6rem)] leading-none tracking-[-0.02em] text-ink">{c.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
