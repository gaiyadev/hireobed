import { nav } from '@/data/site'
import { usePath } from '@/lib/router'
import { useActiveSection } from './useActiveSection'

const sectionIds = nav.map((n) => n.href.split('#')[1]!)
const noSections: string[] = []

/**
 * The homepage section the reader is in, shared by the top and bottom navigation so they always agree.
 * On a case study it is "work"; on any other page, none.
 */
export function useCurrentSection() {
  const path = usePath()
  const onHome = path === '/'
  const active = useActiveSection(onHome ? sectionIds : noSections)
  return onHome ? active : path.startsWith('/work/') ? 'work' : ''
}
