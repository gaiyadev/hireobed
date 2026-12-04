import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

/*
  Light paper is the default identity; dark is an option.
  The storage key is versioned: the previous design was dark-first and saved "dark" for every
  visitor, which would otherwise hide the new design from anyone who has been here before.
*/
export const THEME_KEY = 'theme-v2'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem(THEME_KEY, next) } catch { /* storage unavailable */ }
      return next
    })
  }, [])
  return { theme, toggle }
}
