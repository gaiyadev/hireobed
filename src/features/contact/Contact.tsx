import { useState } from 'react'
import { Mail, PenLine } from 'lucide-react'
import { site } from '@/data/site'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { LinkButton } from '@/components/ui/Button'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/BrandIcons'
import { ContactForm } from './ContactForm'

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: 'LinkedIn', value: 'obed-m-gaiya', href: site.links.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', value: 'gaiyadev', href: site.links.github, Icon: GithubIcon },
  { label: 'Hashnode', value: 'gaiyaobed.hashnode.dev', href: site.links.blog, Icon: PenLine },
  { label: 'WhatsApp', value: site.phone, href: site.whatsapp, Icon: WhatsappIcon },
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
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="h-full">
          <div className="card flex h-full flex-col p-6 sm:p-8">
            <h3 className="t-h3">Reach me directly</h3>
            <p className="label mt-1">Any of these reaches me.</p>
            <ul className="mt-5 divide-y divide-rule border-y border-rule">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper-2 text-accent transition-colors group-hover:bg-accent group-hover:text-paper">
                      <Icon width={18} height={18} strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="meta block">{label}</span>
                      <span className="block truncate transition-colors group-hover:text-accent">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-4 pt-8">
              <LinkButton href={`mailto:${site.email}?subject=Project%20discussion`}>
                Email me <span aria-hidden className="arrow">→</span>
              </LinkButton>
              <CopyEmail />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <div className="card h-full p-6 sm:p-8">
            <h3 className="t-h3">Send a message</h3>
            <p className="label mb-6 mt-1">Tell me what you’re building and what you need.</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
