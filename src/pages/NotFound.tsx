import { useEffect } from 'react'
import { LinkButton } from '@/components/ui/Button'
import { frame } from '@/lib/layout'

export function NotFound() {
  useEffect(() => {
    document.title = 'Page not found · Obed Gaiya'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <section className={`${frame} flex min-h-[80vh] flex-col justify-center pb-24 pt-36`}>
      <p className="label">Error 404</p>
      <h1 className="t-h1 mt-6 max-w-[16ch]">
        This page doesn’t exist<span className="text-accent">.</span>
      </h1>
      <p className="t-lead mt-6 max-w-[40ch] text-ink-2">
        The link may be old, or the address mistyped. Nothing was changed by visiting it.
      </p>
      <div className="mt-10">
        <LinkButton href="/">Back to the homepage <span aria-hidden className="arrow">→</span></LinkButton>
      </div>
    </section>
  )
}
