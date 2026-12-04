import { ExternalLink, Package } from 'lucide-react'
import { openSource } from '@/data/openSource'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'
import { GithubIcon } from '@/components/ui/BrandIcons'

export function OpenSource() {
  return (
    <div className="mt-20">
      <Reveal>
        <h3 className="t-h3">{openSource.title}</h3>
        <p className="label mt-2">{openSource.note}</p>
      </Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {openSource.projects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 0.06}>
            <div className="card flex h-full flex-col p-6">
              <p className="mono break-all text-[0.9rem] text-ink">{p.name}</p>
              <p className="t-small mt-3 flex-1 text-ink-2">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-rule pt-4">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.8rem] text-ink-3 transition-colors hover:text-accent"
                  >
                    {l.kind === 'github' ? <GithubIcon width={15} height={15} /> : <Package size={15} aria-hidden />}
                    {l.label}
                    <ExternalLink size={12} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
