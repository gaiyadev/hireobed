import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'
import { Link, navigate, usePath } from '@/lib/router'
import { LinkButton } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { frame } from '@/lib/layout'

const sectionIds = nav.map((n) => n.href.split('#')[1]!)
const noSections: string[] = []

export function Navbar() {
  const path = usePath()
  const onHome = path === '/'
  const active = useActiveSection(onHome ? sectionIds : noSections)
  const current = onHome ? active : path.startsWith('/work/') ? 'work' : ''
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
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

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the menu first, then scroll on the next frame so the collapsing menu can't cancel it.
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => navigate(href))
  }

  const solid = scrolled || open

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
        <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap" aria-label={`${site.shortName}, home`}>
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-md bg-ink font-mono text-[0.7rem] font-medium text-paper">
            OG
          </span>
          <span className="hidden text-[1.2rem] leading-none tracking-[-0.01em] sm:inline">
            {site.shortName}<span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const isActive = current === n.href.split('#')[1]
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 font-mono text-[0.78rem] transition-colors hover:text-ink',
                    isActive ? 'bg-paper-2 text-ink' : 'text-ink-3',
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
            className="grid h-9 w-9 place-items-center rounded-full border border-rule text-ink-3 transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <LinkButton href="/#contact" className="hidden !py-2 sm:inline-flex">Hire me</LinkButton>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-rule lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="relative lg:hidden">
        <ul className={cn(frame, 'flex flex-col gap-1 pb-5')}>
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={go(n.href)}
                className="block rounded-lg px-3 py-3 text-[1.3rem] text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a href="/#contact" onClick={go('/#contact')} className="flex w-full justify-center bg-ink px-5 py-3.5 font-mono text-[0.8rem] tracking-[0.04em] text-paper">
              Get in touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
