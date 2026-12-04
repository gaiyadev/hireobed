import { useEffect } from 'react'
import { Hero } from '@/features/hero/Hero'
import { Expertise } from '@/features/expertise/Expertise'
import { Projects } from '@/features/projects/Projects'
import { Writing } from '@/features/writing/Writing'
import { Experience } from '@/features/experience/Experience'
import { Contact } from '@/features/contact/Contact'
import { metaFor, usePageMeta } from '@/lib/meta'
import { isFirstLoad, scrollToHash } from '@/lib/router'

export function Home() {
  usePageMeta(metaFor('/'))

  // A direct link like /#writing arrives before the sections exist; scroll once they do.
  useEffect(() => {
    // Only on first load: on Back/Forward the router restores the saved scroll position instead.
    if (isFirstLoad() && window.location.hash) scrollToHash(window.location.hash, false)
  }, [])

  return (
    <>
      <Hero />
      <Projects />
      <Writing />
      <Experience />
      <Expertise />
      <Contact />
    </>
  )
}
