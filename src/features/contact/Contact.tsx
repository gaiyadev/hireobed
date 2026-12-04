import { useState } from 'react'
import { site } from '@/data/site'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { ContactForm } from './ContactForm'

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'LinkedIn', value: 'obed-m-gaiya', href: site.links.linkedin },
  { label: 'GitHub', value: 'gaiyadev', href: site.links.github },
  { label: 'Hashnode', value: 'gaiyaobed.hashnode.dev', href: site.links.blog },
  { label: 'WhatsApp', value: site.phone, href: site.whatsapp },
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
      eyebrow="Contact"
      title={<>Have a system that has to be right? <span className="italic text-ink-2">Tell me about it.</span></>}
      description="Email is the fastest way to reach me. I’m open to senior engineering roles and contract work, and happy to talk through a system you’re building."
      className="bg-paper-2/50"
    >
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col border-t border-rule-strong pt-6">
            <h3 className="t-h3">Reach me directly</h3>
            <p className="label mt-1">Any of these reaches me.</p>
            <ul className="mt-5 divide-y divide-rule border-y border-rule">
              {channels.map(({ label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-baseline gap-x-4 py-3.5"
                  >
                    <span className="label">{label}</span>
                    <span className="truncate transition-colors group-hover:text-accent">{value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <LinkButton href={`mailto:${site.email}?subject=Project%20discussion`}>
                Email me <span aria-hidden className="arrow">→</span>
              </LinkButton>
              <CopyEmail />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <div className="h-full border-t border-rule-strong pt-6">
            <h3 className="t-h3">Send a message</h3>
            <p className="label mb-6 mt-1">Tell me what you’re building and what you need.</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
