import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { nav, site } from '@/data/site'
import { useCurrentSection } from '@/hooks/useCurrentSection'
import { useTheme } from '@/hooks/useTheme'
import { Link } from '@/lib/router'
import { cn } from '@/lib/cn'
import { frame } from '@/lib/layout'

/** Top bar: wordmark and theme toggle everywhere; the section links from 1024px up (below that, BottomNav has them). */
export function Navbar() {
  const current = useCurrentSection()
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frameId = 0
    // rAF-throttled, with hysteresis so the bar can't flap at one threshold.
    const update = () => {
      frameId = 0
      setScrolled((was) => window.scrollY > (was ? 12 : 32))
    }
    const onScroll = () => { if (!frameId) frameId = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  const solid = scrolled

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Always mounted; only its opacity changes, so no layer is created or destroyed on scroll. */}
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 border-b bg-paper/90 backdrop-blur-md transition-opacity duration-300',
          solid ? 'border-rule opacity-100' : 'border-transparent opacity-0',
        )}
      />
      <nav aria-label="Primary" className={cn(frame, 'relative flex h-16 items-center justify-between gap-6')}>
        <Link href="/" className="whitespace-nowrap text-[1.05rem] font-semibold leading-none tracking-[-0.02em]" aria-label={`${site.shortName}, home`}>
          {site.shortName}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => {
            const isActive = current === n.href.split('#')[1]
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'border-b py-1 font-mono text-[0.78rem] transition-colors hover:text-ink',
                    isActive ? 'border-accent text-ink' : 'border-transparent text-ink-3',
                  )}
                >
                  {n.label}
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid h-9 w-9 place-items-center text-ink-3 transition-colors hover:text-accent"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
