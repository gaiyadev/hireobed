import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BottomNav } from '@/components/layout/BottomNav'
import { BackToTop } from '@/components/ui/BackToTop'
import { Home } from '@/pages/Home'
import { CaseStudy } from '@/pages/CaseStudy'
import { NotFound } from '@/pages/NotFound'
import { usePath } from '@/lib/router'

function Page({ path }: { path: string }) {
  if (path === '/' || path === '/index.html') return <Home />
  const work = path.match(/^\/work\/([a-z0-9-]+)$/)
  if (work?.[1]) return <CaseStudy key={work[1]} slug={work[1]} />
  return <NotFound />
}

export default function App() {
  const path = usePath().replace(/\/+$/, '') || '/'
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[0.8rem] focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Page path={path} />
      </main>
      <Footer />
      <BackToTop />
      <BottomNav />
    </>
  )
}
