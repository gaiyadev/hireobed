import { useState } from 'react'
import { site } from '@/data/site'
import { Section } from '@/components/ui/Section'
import { ContactForm } from './ContactForm'

const channels: Array<{ label: string; value: string; href: string; download?: string }> = [
  { label: 'LinkedIn', value: 'obed-m-gaiya', href: site.links.linkedin },
  { label: 'GitHub', value: 'gaiyadev', href: site.links.github },
  { label: 'Hashnode', value: 'gaiyaobed.hashnode.dev', href: site.links.blog },
  { label: 'CV', value: `${site.cv.label} (PDF)`, href: site.cv.href, download: site.cv.filename },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable: the mailto link still works */ }
  }
  return (
    <button type="button" onClick={copy} className="font-mono text-[0.8rem] text-ink-3 transition-colors hover:text-ink">
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email address'}</span>
    </button>
  )
}

export function Contact() {
  return (
    <Section
      id="contact"
      head="Contact"
      title={
        <>
          Email is the fastest way to reach me:{' '}
          <a href={`mailto:${site.email}`} className="link block text-accent [overflow-wrap:anywhere]">{site.email}</a>
        </>
      }
      description="I’m open to senior engineering roles and contract work, and happy to talk through a system you’re building."
    >
      <div className="-mt-4 mb-14"><CopyEmail /></div>

      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-t border-rule-strong pt-6">
          <h3 className="t-h3">Elsewhere</h3>
          <ul className="mt-5 divide-y divide-rule border-y border-rule">
            {channels.map(({ label, value, href, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(download ? { download } : { target: '_blank', rel: 'noreferrer noopener' })}
                  className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-x-4 py-3.5"
                >
                  <span className="label">{label}</span>
                  <span className="truncate transition-colors group-hover:text-accent">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-rule-strong pt-6">
          <h3 className="t-h3">Send a message</h3>
          <p className="label mb-6 mt-1">Tell me what you’re building and what you need.</p>
          <ContactForm />
        </div>
      </div>
    </Section>
  )
}
