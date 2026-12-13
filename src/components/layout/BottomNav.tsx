import { useEffect, useState } from 'react'
import { nav } from '@/data/site'
import { useCurrentSection } from '@/hooks/useCurrentSection'
import { Link } from '@/lib/router'
import { cn } from '@/lib/cn'

/** Fields that open the on-screen keyboard. */
const isTextField = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.matches('input:not([type=checkbox]):not([type=radio]):not([type=submit]), textarea, select') || el.isContentEditable)

/**
 * Section navigation for phones and tablets: a fixed bar along the bottom of the screen, within thumb reach.
 * Each tab carries its section number, as the running heads do; the current one gets the accent rule on top.
 * Hidden from 1024px up, where the top bar shows the same links.
 */
export function BottomNav() {
  const current = useCurrentSection()
  const [typing, setTyping] = useState(false)

  // Step out of the way while the keyboard is open, so the bar doesn't sit on top of it or the field.
  useEffect(() => {
    const onIn = (e: FocusEvent) => isTextField(e.target) && setTyping(true)
    const onOut = (e: FocusEvent) => isTextField(e.target) && setTyping(false)
    document.addEventListener('focusin', onIn)
    document.addEventListener('focusout', onOut)
    return () => {
      document.removeEventListener('focusin', onIn)
      document.removeEventListener('focusout', onOut)
    }
  }, [])

  return (
    <nav
      aria-label="Sections"
      className={cn(
        'bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper/95 backdrop-blur-md transition-transform duration-200 lg:hidden print:hidden',
        typing && 'translate-y-full',
      )}
    >
      <ul className="mx-auto grid max-w-xl grid-cols-5">
        {nav.map((n, i) => {
          const id = n.href.split('#')[1]
          const isActive = current === id
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={isActive ? 'true' : undefined}
                tabIndex={typing ? -1 : undefined}
                className="relative flex h-[calc(var(--bottom-nav-h)-1px)] flex-col items-center justify-center gap-0.5 transition-colors active:bg-paper-2"
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute inset-x-2 top-0 h-[2px] origin-center bg-accent transition-transform duration-200',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
                <span aria-hidden className={cn('font-mono text-[0.66rem] leading-none', isActive ? 'text-accent' : 'text-ink-3')}>
                  §{i + 1}
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap text-[0.72rem] leading-tight tracking-[-0.01em]',
                    isActive ? 'font-semibold text-ink' : 'font-medium text-ink-2',
                  )}
                >
                  {n.label}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
