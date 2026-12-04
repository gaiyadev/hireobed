import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

/*
  A deliberately small router: the site has two kinds of page (home and case studies),
  which does not justify a routing dependency. Uses the History API, wraps page changes
  in a View Transition where the browser supports it, and restores scroll on back/forward.
*/

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** The path being prerendered at build time, where there is no window. */
let serverPath = '/'
export const setServerPath = (path: string) => { serverPath = path }
const readPath = () => (typeof window === 'undefined' ? serverPath : window.location.pathname)

export function usePath() {
  return useSyncExternalStore(subscribe, readPath, readPath)
}

/** True until the first client-side navigation. Pages use it to honour a #hash only on first load. */
let firstLoad = true
export const isFirstLoad = () => firstLoad

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Render the new page, then run `after` (scrolling) once the DOM reflects it.
 * With View Transitions the update callback runs asynchronously, so scrolling must
 * happen inside it, after React has flushed, not straight after this call.
 */
function transition(update: () => void, after: () => void) {
  firstLoad = false
  const run = () => {
    flushSync(update)
    after()
  }
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (doc.startViewTransition && !reducedMotion()) doc.startViewTransition(run)
  else run()
}

/** Jump without animation, so a new page starts at the top and Back lands exactly where you were. */
const jumpTo = (top: number) => window.scrollTo({ top, behavior: 'instant' })

type Position = { scrollY: number; anchor?: string; offset?: number }

/**
 * Where the reader is, relative to the page section at the top of the viewport.
 * A raw scrollY isn't enough: sections below the fold render lazily (content-visibility),
 * so pixel offsets shift once they are laid out. Section + offset lands on the same content.
 */
function currentPosition(): Position {
  let anchor: HTMLElement | undefined
  for (const el of document.querySelectorAll<HTMLElement>('main > [id]')) {
    if (el.getBoundingClientRect().top <= 1) anchor = el
    else break
  }
  return anchor
    ? { scrollY: window.scrollY, anchor: anchor.id, offset: -anchor.getBoundingClientRect().top }
    : { scrollY: window.scrollY }
}

/**
 * Sections near the viewport can finish rendering just after we restore, shifting content.
 * For a short window, re-apply the section-relative position whenever layout changes,
 * and stop at once if the reader starts scrolling or typing.
 */
function holdPosition(el: HTMLElement, offset: number) {
  const apply = () => jumpTo(el.getBoundingClientRect().top + window.scrollY + offset)
  const observer = new ResizeObserver(apply)
  const stop = () => {
    observer.disconnect()
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) window.removeEventListener(type, stop)
  }
  observer.observe(document.body)
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const) window.addEventListener(type, stop, { passive: true })
  window.setTimeout(stop, 600)
}

function restore(pos: Position | null): boolean {
  if (!pos) return false
  const el = pos.anchor ? document.getElementById(pos.anchor) : null
  if (el && typeof pos.offset === 'number') {
    jumpTo(el.getBoundingClientRect().top + window.scrollY + pos.offset)
    holdPosition(el, pos.offset)
    return true
  }
  if (typeof pos.scrollY === 'number') {
    jumpTo(pos.scrollY)
    return true
  }
  return false
}

/** Calls back once scrolling stops. Uses `scrollend` where supported, a short debounce elsewhere. */
function onScrollEnd(cb: () => void) {
  // Reflect.has rather than `in`: TypeScript assumes every browser has onscrollend; older Safari doesn't.
  if (Reflect.has(window, 'onscrollend')) {
    window.addEventListener('scrollend', cb, { once: true })
    return
  }
  let t = 0
  const onScroll = () => {
    window.clearTimeout(t)
    t = window.setTimeout(() => {
      window.removeEventListener('scroll', onScroll)
      cb()
    }, 120)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
}

/**
 * Smooth-scroll to an element and make sure we actually arrive.
 * Sections render lazily (content-visibility) as the scroll passes through them; their real
 * heights can move the target after the scroll has been aimed. When the scroll ends, check and
 * settle onto the target with a short follow-up scroll.
 */
function smoothTo(el: HTMLElement) {
  // Long distances: jump most of the way, then glide the last stretch. Smooth-scrolling
  // 10,000px is slow and makes every section on the way render.
  const distance = el.getBoundingClientRect().top
  const glide = window.innerHeight * 0.75
  if (Math.abs(distance) > glide * 2) jumpTo(window.scrollY + distance - Math.sign(distance) * glide)
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  let attempts = 0
  const settle = () => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    if (Math.abs(el.getBoundingClientRect().top - pad) > 2 && attempts++ < 3) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      onScrollEnd(settle)
    }
  }
  onScrollEnd(settle)
}

export function scrollToHash(hash: string, smooth: boolean) {
  const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  if (!el) return false
  if (smooth && !reducedMotion()) smoothTo(el)
  // 'instant', not 'auto': 'auto' inherits the page's CSS smooth scrolling.
  else el.scrollIntoView({ behavior: 'instant', block: 'start' })
  return true
}

export function navigate(href: string) {
  const url = new URL(href, window.location.origin)
  const target = url.pathname + url.hash

  if (url.pathname === window.location.pathname) {
    // Same page: just move to the section (or the top) and keep the URL in step.
    history.replaceState(history.state, '', target)
    if (!url.hash || !scrollToHash(url.hash, true)) window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
    return
  }

  // Remember where we were, so Back returns to the same spot.
  history.replaceState({ ...(history.state ?? {}), ...currentPosition() }, '')
  transition(
    () => {
      history.pushState({ scrollY: 0 }, '', target)
      emit()
    },
    () => {
      if (!url.hash || !scrollToHash(url.hash, false)) jumpTo(0)
    },
  )
}

if (typeof window !== 'undefined') {
  history.scrollRestoration = 'manual'
  window.addEventListener('popstate', (e) => {
    const saved = e.state as Position | null
    transition(emit, () => {
      if (!restore(saved) && !scrollToHash(window.location.hash, false)) jumpTo(0)
    })
  })
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/** Internal link: client-side navigation for paths starting with "/"; normal behaviour otherwise. */
export function Link({ href, onClick, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (!href.startsWith('/')) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...rest} />
}
