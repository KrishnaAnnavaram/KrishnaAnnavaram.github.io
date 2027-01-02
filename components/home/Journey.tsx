'use client'

import { useState } from 'react'
import { Plane } from 'lucide-react'
import { STOPS } from '@/data/journey'
import { cn } from '@/lib/utils'
import { Photo } from '@/components/ui/Photo'

const X = (i: number) => ((i + 0.5) / STOPS.length) * 600
const Y = (i: number) => (i % 2 ? 38 : 92)
const hop = (i: number) => `M${X(i)} ${Y(i)}C${X(i) + 50} ${Y(i)} ${X(i + 1) - 50} ${Y(i + 1)} ${X(i + 1)} ${Y(i + 1)}`
const FLIGHT = 2 // India to Texas

export function Journey() {
  const [at, setAt] = useState(3)
  const stop = STOPS[at]

  return (
    <div>
      <div className="relative h-36 sm:h-40">
        <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {STOPS.slice(0, -1).map((s, i) => (
            <path key={s.id} d={hop(i)} fill="none" strokeWidth={4} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray={i === FLIGHT ? '2 11' : undefined} className={i < at ? 'stroke-marigold-deep' : 'stroke-rule-strong'} />
          ))}
        </svg>
        <span className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-sunken p-1 text-ink" style={{ left: '50%', top: '50%' }} aria-hidden>
          <Plane size={22} className="rotate-45" />
        </span>
        {STOPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === at}
            aria-label={`${s.year}, ${s.name}`}
            onClick={() => setAt(i)}
            style={{ left: `${(X(i) / 600) * 100}%`, top: `${(Y(i) / 130) * 100}%` }}
            className={cn('absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 transition-transform sm:size-14', i === at ? 'scale-110 border-navy bg-marigold text-navy' : 'border-rule-strong bg-surface text-ink hover:scale-105')}
          >
            <s.icon size={20} aria-hidden />
          </button>
        ))}
      </div>
      <div className="grid grid-cols-6 text-center text-sm font-semibold text-ink" aria-hidden>
        {STOPS.map((s) => <span key={s.id}>{s.year}</span>)}
      </div>

      <div aria-live="polite" className="mt-10 grid items-center gap-8 sm:grid-cols-[14rem_1fr] lg:gap-14">
        {stop.photo ? (
          <Photo photo={stop.photo} className="aspect-[4/5] w-44 rounded-2xl object-cover sm:w-56" />
        ) : (
          <div className="tone-teal grid aspect-[4/5] w-44 place-items-center rounded-2xl text-marigold sm:w-56"><stop.icon size={96} strokeWidth={1.3} aria-hidden /></div>
        )}
        <div className="sm:min-h-48">
          <p className="text-ink-soft">{stop.year === 'Now' ? 'Today' : stop.year}, {stop.place}</p>
          <p className="display mt-2 text-[clamp(2rem,4.5vw,3.6rem)] leading-none text-ink">{stop.name}</p>
          <p className="mt-4 max-w-[32ch] text-xl text-ink-soft">{stop.line}</p>
        </div>
      </div>
    </div>
  )
}
