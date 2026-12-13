import type { CSSProperties } from 'react'

/** The page frame: one measure for every section, so edges line up down the page. */
export const frame = 'mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-12'

/** 12-column grid used for asymmetric compositions. */
export const grid = 'grid grid-cols-1 gap-x-6 lg:grid-cols-12 lg:gap-x-8'

/**
 * Placeholder heights for sections that render lazily (content-visibility: auto), measured from
 * the real layout as [below 1024px, 1024px and up], at 390px and 1440px wide. Close estimates keep jump-links and the
 * scrollbar accurate before a section has rendered. Re-measure if a section changes a lot.
 */
const sectionHeights: Record<string, [number, number]> = {
  work: [6000, 3420],
  writing: [3130, 2160],
  experience: [2850, 1820],
  expertise: [1960, 1060],
  contact: [1460, 1100],
}

export function deferStyle(id: string): CSSProperties | undefined {
  const h = sectionHeights[id]
  return h ? ({ '--cis-m': `${h[0]}px`, '--cis-d': `${h[1]}px` } as CSSProperties) : undefined
}
