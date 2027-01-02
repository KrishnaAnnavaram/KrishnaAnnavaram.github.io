/** A number you can see: `filled` of `total` dots. */
export function DotCount({ filled, total, headline, label }: { filled: number; total: number; headline: string; label: string }) {
  const cols = total === 100 ? 10 : Math.min(total, 10)
  const rows = Math.ceil(total / cols)
  return (
    <figure>
      <svg viewBox={`0 0 200 ${rows * 20}`} className="w-full max-w-[15rem]" aria-hidden>
        {Array.from({ length: total }, (_, i) => (
          <circle key={i} cx={10 + (i % cols) * 20} cy={10 + Math.floor(i / cols) * 20} r={7.5} className={i < filled ? 'fill-marigold-deep' : 'fill-rule'} />
        ))}
      </svg>
      <figcaption className="mt-5">
        <span className="block text-2xl font-bold text-ink">{headline}</span>
        <span className="mt-1 block text-ink-soft">{label}</span>
      </figcaption>
    </figure>
  )
}
