import { useState } from 'react'
import { flowEdges, flowNodes, flowSteps } from '@/data/fintech'
import { cn } from '@/lib/cn'

const COL_X = [10, 210, 410, 610, 810]
const ROW_Y = [30, 170, 310]
const W = 150
const H = 64

/**
 * Fig. 1: how a payment should move through a reliable system.
 * Drawn like a technical illustration: hairlines, no fills beyond paper, accent only on the traced path.
 * Hovering or focusing a step in the caption traces it in the drawing.
 */
export function FlowDiagram() {
  const [active, setActive] = useState<number | null>(null)
  const step = active === null ? null : flowSteps[active]
  const nodeOn = (id: string) => !step || step.nodes.includes(id)
  const edgeOn = (id: string) => !step || step.edges.includes(id)

  return (
    <figure>
      {/* On narrow screens the drawing keeps a legible size and scrolls sideways. */}
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <svg viewBox="0 0 970 400" role="img" aria-labelledby="flow-title flow-desc" className="h-auto w-full min-w-[42rem]">
          <title id="flow-title">The path of a payment through a reliable system</title>
          <desc id="flow-desc">
            A request flows from the client through an API gateway with authentication, to a transaction service that deduplicates with Redis,
            reserves funds in a wallet service, and posts to a ledger committed atomically in PostgreSQL. Events are published to a message queue
            that drives notifications. Provider webhooks are verified and queued. Reconciliation compares the ledger to provider records.
          </desc>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10z" fill="var(--ink-3)" />
            </marker>
            <marker id="arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0 L10 5 L0 10z" fill="var(--accent)" />
            </marker>
          </defs>

          {flowEdges.map((e) => {
            const on = edgeOn(e.id)
            const traced = on && step
            const nums = (e.d.match(/-?\d+/g) ?? []).map(Number)
            const lx = ((nums[0] ?? 0) + (nums[nums.length - 2] ?? 0)) / 2
            const ly = ((nums[1] ?? 0) + (nums[nums.length - 1] ?? 0)) / 2
            return (
              <g key={e.id} className={cn('transition-opacity duration-300', !on && 'opacity-20')}>
                <path
                  d={e.d}
                  fill="none"
                  stroke={traced ? 'var(--accent)' : 'var(--ink-3)'}
                  strokeWidth={traced ? 1.6 : 1}
                  strokeDasharray={e.dashed ? '3 4' : undefined}
                  markerEnd={traced ? 'url(#arrow-on)' : 'url(#arrow)'}
                />
                {e.label && (
                  <g transform={`translate(${lx} ${ly})`}>
                    <rect x="-9" y="-9" width="18" height="18" fill="var(--paper)" />
                    <text textAnchor="middle" dy="3.5" fontSize="11" fontFamily="var(--font-mono)" fill={traced ? 'var(--accent)' : 'var(--ink-2)'}>{e.label}</text>
                  </g>
                )}
              </g>
            )
          })}

          {flowNodes.map((n) => {
            const on = nodeOn(n.id)
            return (
              <g key={n.id} transform={`translate(${COL_X[n.col]} ${ROW_Y[n.row]})`} className={cn('transition-opacity duration-300', !on && 'opacity-25')}>
                <rect
                  width={W}
                  height={H}
                  rx="1.5"
                  fill="var(--card)"
                  stroke={on && step ? 'var(--accent)' : 'var(--rule-strong)'}
                  strokeDasharray={n.external ? '3 3' : undefined}
                />
                <text x={W / 2} y="28" textAnchor="middle" fontSize="15" fill="var(--ink)" fontFamily="var(--font-sans)" fontWeight="500">{n.label}</text>
                <text x={W / 2} y="46" textAnchor="middle" fontSize="9.5" fill="var(--ink-3)" fontFamily="var(--font-mono)">{n.sub}</text>
              </g>
            )
          })}

          <text x="10" y="392" fontSize="10.5" fill="var(--ink-3)" fontFamily="var(--font-mono)">
            Solid: request path · Dashed: supporting calls · Dashed boxes: external systems · A–C: asynchronous paths
          </text>
        </svg>
      </div>

      <figcaption className="mt-6">
        <p className="t-small max-w-[70ch] text-ink-2">
          <span className="text-ink">Fig. 1. </span>The path of a payment through a reliable system, the subject of the series.
          <span className="hidden md:inline"> Hover a step below to trace it.</span>
          <span className="md:hidden"> Tap a step below to trace it; scroll the drawing sideways.</span>
        </p>
        {/* A figure legend, set small in three columns, not another ruled list. */}
        <ol className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3" onMouseLeave={() => setActive(null)}>
          {flowSteps.map((s, i) => (
            <li key={s.label}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="grid w-full grid-cols-[1.5rem_1fr] text-left"
              >
                <span className={cn('meta pt-[0.15rem] transition-colors', active === i && 'text-accent')}>{s.label}</span>
                <span className="text-[0.95rem] leading-snug text-ink-2">
                  <span className={cn('text-ink transition-colors', active === i && 'text-accent')}>{s.title}.</span> {s.body}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}
