import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

/*
  Light paper is the default identity; dark is an option.
  The storage key is versioned: the previous design was dark-first and saved "dark" for every
  visitor, which would otherwise hide the new design from anyone who has been here before.
  The class on <html> is the source of truth (an inline script in index.html sets it before paint).
  Prerendered HTML is always light, so hydration starts from 'light' and then reads the class.
*/
export const THEME_KEY = 'theme-v2'

const listeners = new Set<() => void>()
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
const read = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const readServer = (): Theme => 'light'

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, readServer)
  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    try { localStorage.setItem(THEME_KEY, next) } catch { /* storage unavailable */ }
    listeners.forEach((l) => l())
  }, [])
  return { theme, toggle }
}
