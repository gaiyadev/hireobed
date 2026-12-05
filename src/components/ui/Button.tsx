import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from '@/lib/router'
import { cn } from '@/lib/cn'

type Variant = 'solid' | 'line'

const styles: Record<Variant, string> = {
  // Square corners on purpose: a printed-label feel rather than an app pill.
  solid:
    'inline-flex items-center gap-3 bg-ink px-5 py-3.5 font-mono text-[0.8rem] tracking-[0.04em] text-paper transition-colors hover:bg-accent',
  line:
    'inline-flex items-center gap-3 border-b border-rule-strong pb-1 font-mono text-[0.8rem] tracking-[0.04em] text-ink transition-colors hover:border-accent hover:text-accent',
}

interface LinkButtonProps {
  href: string
  variant?: Variant
  children: ReactNode
  className?: string
  external?: boolean
  /** Download the target under this file name instead of navigating to it (e.g. the CV). */
  download?: string
}

/** A call to action rendered as a link. Internal paths use client-side navigation. */
export function LinkButton({ href, variant = 'solid', children, className, external, download }: LinkButtonProps) {
  const cls = cn(styles[variant], className)
  // A plain anchor: the client router would otherwise treat a /file.pdf path as a page.
  if (download) return <a href={href} download={download} className={cls}>{children}</a>
  if (external || /^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
        {children}
      </a>
    )
  }
  return <Link href={href} className={cls}>{children}</Link>
}

export function Button({ variant = 'solid', className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn(styles[variant], 'disabled:opacity-60', className)} {...rest}>{children}</button>
}
