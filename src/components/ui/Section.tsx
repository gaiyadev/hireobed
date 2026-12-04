import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '@/lib/cn'
import { deferStyle, frame } from '@/lib/layout'

interface Props {
  id: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

/** Every homepage section opens the same way: a mono eyebrow, a serif title, an optional description. */
export function Section({ id, eyebrow, title, description, children, className }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('defer-render relative py-24 sm:py-32', className)}
      style={deferStyle(id)}
    >
      <div className={frame}>
        <Reveal className="mb-14 max-w-3xl">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2 id={`${id}-title`} className="t-h2">{title}</h2>
          {description && <div className="t-lead mt-6 text-ink-2">{description}</div>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
