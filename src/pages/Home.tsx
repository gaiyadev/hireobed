import { useEffect } from 'react'
import { Hero } from '@/features/hero/Hero'
import { Expertise } from '@/features/expertise/Expertise'
import { Projects } from '@/features/projects/Projects'
import { Writing } from '@/features/writing/Writing'
import { Stack } from '@/features/stack/Stack'
import { Philosophy } from '@/features/philosophy/Philosophy'
import { Experience } from '@/features/experience/Experience'
import { Contact } from '@/features/contact/Contact'
import { site } from '@/data/site'
import { usePageMeta } from '@/lib/meta'
import { isFirstLoad, scrollToHash } from '@/lib/router'

export function Home() {
  usePageMeta({
    title: `${site.shortName}, ${site.title} · Backend, Distributed Systems, Fintech`,
    description:
      'Obed Gaiya is a senior software engineer in Abuja who designs and builds backend systems for lending, payments, payroll and large-scale platforms, with a focus on reliability and data integrity.',
    path: '/',
  })

  // A direct link like /#writing arrives before the sections exist; scroll once they do.
  useEffect(() => {
    // Only on first load: on Back/Forward the router restores the saved scroll position instead.
    if (isFirstLoad() && window.location.hash) scrollToHash(window.location.hash, false)
  }, [])

  return (
    <>
      <Hero />
      <Expertise />
      <Projects />
      <Writing />
      <Stack />
      <Philosophy />
      <Experience />
      <Contact />
    </>
  )
}
