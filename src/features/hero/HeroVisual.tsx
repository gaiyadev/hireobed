import { site } from '@/data/site'

const nodes = [
  { x: 48, y: 96 }, { x: 330, y: 64 }, { x: 362, y: 250 }, { x: 64, y: 322 }, { x: 200, y: 24 },
]

/** Portrait inside a quiet network of nodes. CSS animation, transform/opacity only; still under reduced motion. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] lg:max-w-md">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <g stroke="var(--accent)" fill="none">
          <circle className="orbit" cx="200" cy="200" r="150" strokeOpacity="0.4" strokeDasharray="2 8" />
          <circle cx="200" cy="200" r="184" stroke="var(--rule-strong)" />
          {nodes.map((n, i) => <line key={i} x1="200" y1="200" x2={n.x} y2={n.y} stroke="var(--rule-strong)" />)}
        </g>
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="4" fill="var(--accent)" />
            <circle className="node-pulse" style={{ animationDelay: `${i * 0.6}s` }} cx={n.x} cy={n.y} r="4" fill="none" stroke="var(--accent)" />
          </g>
        ))}
      </svg>
      <div className="absolute inset-[17%] overflow-hidden rounded-2xl border border-rule-strong bg-card">
        <img
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          width={460}
          height={460}
          fetchPriority="high"
          decoding="async"
          // Full colour. Multiply only melts the photo's white backdrop into the card in light mode.
          className="h-full w-full object-cover mix-blend-multiply dark:mix-blend-normal"
        />
      </div>
    </div>
  )
}
