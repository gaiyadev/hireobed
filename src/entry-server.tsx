import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { setServerPath } from '@/lib/router'
import { metaFor } from '@/lib/meta'
import { caseStudies } from '@/data/caseStudies'
import { site } from '@/data/site'

/** Every route that gets a static HTML file at build time. */
export const routes = ['/', ...caseStudies.map((c) => `/work/${c.slug}`)]

export { metaFor, site }

export function render(path: string) {
  setServerPath(path)
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
