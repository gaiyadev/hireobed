const lifecycle = ['Origination', 'Approval', 'Disbursement', 'Repayment']

interface Props {
  name: string
  image?: { src: string; src2x?: string }
  className?: string
}

/**
 * The picture at the top of a project card: a screenshot when there is one.
 * FracXn's site is offline, so its card shows the loan lifecycle it ran on instead.
 */
export function ProjectArt({ name, image, className }: Props) {
  if (image) {
    return (
      <img
        src={image.src}
        srcSet={image.src2x ? `${image.src} 800w, ${image.src2x} 1600w` : undefined}
        sizes="(min-width: 768px) 42rem, 100vw"
        alt={`Screenshot of the ${name} website`}
        width={800}
        height={500}
        loading="lazy"
        decoding="async"
        // Muted until hover, so a client's brand colours don't outshout the page; full colour on the case page.
        className={`aspect-[16/9] w-full object-cover object-top saturate-[0.35] transition duration-500 group-hover:saturate-100 ${className ?? ''}`}
      />
    )
  }
  return (
    <div className={`relative flex aspect-[16/9] w-full flex-col justify-center bg-paper-2 px-6 sm:px-10 ${className ?? ''}`}>
      <p className="meta">The loan lifecycle</p>
      <ol aria-label="Loan lifecycle" className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
        {lifecycle.map((step, i) => (
          <li key={step} className="border-t border-rule-strong pt-3">
            <span className="meta text-accent">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-1 text-[1.2rem] leading-tight tracking-[-0.01em]">{step}</p>
          </li>
        ))}
      </ol>
      <p className="label mt-6">Alongside invoice financing and factoring, payroll and instant settlement.</p>
    </div>
  )
}
