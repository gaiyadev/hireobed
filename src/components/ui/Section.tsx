import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { deferStyle, frame } from '@/lib/layout'

interface Props {
  id: string
  /** Running head on the rule above the section. */
  head: string
  /** Optional note set flush right on the same rule (a count, a date range). */
  aside?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Larger title, for the section the page is built around. */
  major?: boolean
  children: ReactNode
  className?: string
}

/** A homepage section: a running head on a full-width rule, then the title. Sizes vary with the section's weight. */
export function Section({ id, head, aside, title, description, major, children, className }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('defer-render relative py-16 sm:py-20', className)}
      style={deferStyle(id)}
    >
      <div className={frame}>
        <div className="running-head">
          <p className="label">{head}</p>
          {aside && <p className="meta">{aside}</p>}
        </div>
        <div className={cn('mt-8 max-w-3xl', major ? 'mb-14 max-w-4xl' : 'mb-10')}>
          <h2 id={`${id}-title`} className={major ? 't-h1' : 't-h2'}>{title}</h2>
          {description && <div className="t-lead mt-6 text-ink-2">{description}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}
