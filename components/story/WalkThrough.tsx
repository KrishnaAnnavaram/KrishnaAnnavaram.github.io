'use client'

import { useState } from 'react'
import type { Story } from '@/data/stories'
import { cn } from '@/lib/utils'
import { Scene } from './Scene'

/** The story as a picture you step through. The steps are a real sequence, so they are numbered. */
export function WalkThrough({ story }: { story: Story }) {
  const [step, setStep] = useState(0)
  const last = story.steps.length - 1

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <div className={cn('rounded-[2rem] p-5 sm:p-10', `tone-${story.tone}`)}>
        <Scene id={story.scene} step={step} className="w-full" />
      </div>
      <div>
        <ol className="space-y-2">
          {story.steps.map((s, i) => {
            const on = i === step
            return (
              <li key={s.title}>
                <button
                  type="button"
                  aria-current={on ? 'step' : undefined}
                  onClick={() => setStep(i)}
                  className={cn('flex w-full items-start gap-4 rounded-2xl p-4 text-left transition-colors', on ? 'bg-sunken' : 'hover:bg-sunken')}
                >
                  <span className={cn('grid size-9 shrink-0 place-items-center rounded-full font-bold', on ? 'bg-marigold text-navy' : 'border-2 border-rule-strong text-ink-muted')}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block pt-0.5 text-xl font-semibold text-ink">{s.title}</span>
                    <span className={cn('mt-1 block text-ink-soft', !on && 'sr-only')}>{s.line}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
        <button
          type="button"
          onClick={() => setStep(step === last ? 0 : step + 1)}
          className="mt-5 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-accent"
        >
          {step === last ? 'Play it again' : 'Next step'}
        </button>
      </div>
    </div>
  )
}
