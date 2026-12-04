import { MessagesSquare, Sparkles, Workflow, type LucideIcon } from 'lucide-react'
import type { TechGlyph } from '@/data/types'
import { techIcons } from '@/lib/techIcons'

const glyphs: Record<TechGlyph, LucideIcon> = { chat: MessagesSquare, sparkles: Sparkles, workflow: Workflow }

/** Brand logo (inline SVG in the current text colour, so it follows the theme) or a line glyph for concepts without a logo. */
export function TechIcon({ slug, glyph }: { slug?: string; glyph?: TechGlyph }) {
  const icon = slug ? techIcons[slug] : undefined
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden className="shrink-0 text-ink-3">
        <path d={icon.path} />
      </svg>
    )
  }
  if (glyph) {
    const Glyph = glyphs[glyph]
    return <Glyph size={16} strokeWidth={1.6} aria-hidden className="shrink-0 text-ink-3" />
  }
  return null
}
