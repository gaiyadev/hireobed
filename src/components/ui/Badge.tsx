import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent'; className?: string }) {
  return <span className={cn('pill', tone === 'accent' && 'pill-accent', className)}>{children}</span>
}
