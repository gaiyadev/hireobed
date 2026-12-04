import { useEffect } from 'react'
import { site } from '@/data/site'
import { caseStudyBySlug } from '@/data/caseStudies'

export interface PageMeta { title: string; description: string; path: string; noindex?: boolean }

const HOME_DESCRIPTION =
  'Obed Gaiya is a senior software engineer in Abuja who designs and builds backend systems for lending, payments, payroll and large-scale platforms, with a focus on reliability and data integrity.'

/** Title, description and canonical path for a route. Shared by the client and the build-time prerender. */
export function metaFor(path: string): PageMeta {
  if (path === '/') {
    return { title: `${site.shortName}, ${site.title} · Backend, Distributed Systems, Fintech`, description: HOME_DESCRIPTION, path }
  }
  const slug = path.match(/^\/work\/([a-z0-9-]+)$/)?.[1]
  const c = slug ? caseStudyBySlug(slug) : undefined
  if (c) return { title: `${c.title} · Case study · ${site.shortName}`, description: c.dek, path }
  return { title: `Page not found · ${site.shortName}`, description: '', path, noindex: true }
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  if (el) el.setAttribute(attr, value)
}

/** Keeps the head in step after client-side navigation. The first page arrives prerendered. */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    const url = site.siteUrl + path
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
  }, [title, description, path])
}
