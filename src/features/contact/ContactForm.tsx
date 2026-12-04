import { useState, type FormEvent, type ReactNode } from 'react'
import { site } from '@/data/site'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'
type Fields = 'name' | 'email' | 'subject' | 'message'
type Errors = Partial<Record<Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Record<Fields, string>): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can understand your request.'
  return e
}

// Underline-only fields: a form on paper, not a stack of boxes.
const input =
  'w-full border-0 border-b bg-transparent px-0 py-2.5 text-[1.05rem] text-ink outline-none transition-colors placeholder:text-ink-3/70 focus:border-ink'

function Field({ id, label, error, children }: { id: Fields; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label block">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="meta mt-1.5 !text-accent">{error}</p>}
    </div>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (raw['company']) return // honeypot: bots fill hidden fields
    const values = { name: raw['name'] ?? '', email: raw['email'] ?? '', subject: raw['subject'] ?? '', message: raw['message'] ?? '' }

    const found = validate(values)
    setErrors(found)
    const firstInvalid = (Object.keys(found) as Fields[])[0]
    if (firstInvalid) { form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus(); return }

    if (!site.formEndpoint) {
      // No form service configured: hand the message to the visitor's email app. We cannot know it was sent.
      const body = `${values.message}\n\n${values.name} (${values.email})`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const aria = (id: Fields) => ({ 'aria-invalid': errors[id] ? true : undefined, 'aria-describedby': errors[id] ? `${id}-error` : undefined })
  const line = (id: Fields) => (errors[id] ? 'border-accent' : 'border-rule-strong')

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7" aria-label="Contact form">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required className={cn(input, line('name'))} {...aria('name')} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={cn(input, line('email'))} {...aria('email')} />
        </Field>
      </div>
      <Field id="subject" label="Subject" error={errors.subject}>
        <input id="subject" name="subject" required className={cn(input, line('subject'))} {...aria('subject')} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea id="message" name="message" rows={4} required className={cn(input, line('message'), 'resize-y')} placeholder="What are you building, and what do you need?" {...aria('message')} />
      </Field>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <Button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send'} <span aria-hidden className="arrow">→</span>
      </Button>

      <div role="status" aria-live="polite" className="t-small min-h-6">
        {status === 'sent' && <p>Thanks. Your message was sent, and I’ll reply by email.</p>}
        {status === 'mailto' && (
          <p className="text-ink-2">
            Your email app should now be open with the message ready to send. Nothing has been sent yet. If it didn’t open, email me at{' '}
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
        {status === 'error' && (
          <p className="text-accent">
            Your message could not be sent. Please try again, or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
