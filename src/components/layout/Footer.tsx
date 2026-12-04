import { site } from '@/data/site'
import { Link, usePath } from '@/lib/router'
import { cn } from '@/lib/cn'
import { frame } from '@/lib/layout'

export function Footer() {
  const path = usePath()
  return (
    <footer className="border-t border-rule">
      <div className={cn(frame, 'grid gap-y-6 py-10 sm:grid-cols-3 sm:items-baseline')}>
        <p className="t-small">
          {site.name}
          <span className="text-ink-3">, {site.designations.join(', ')}</span>
        </p>
        {/* Colophon: says what the page is made of, the way a printed publication would. */}
        <p className="meta sm:text-center">Set in Newsreader and IBM Plex Mono</p>
        <p className="meta sm:text-right">
          © {new Date().getFullYear()} <span aria-hidden>·</span>{' '}
          <Link href={`${path}#top`} className="link">Back to top</Link>
        </p>
      </div>
    </footer>
  )
}
