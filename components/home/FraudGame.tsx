'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Coffee, Gift, Home, Laptop, Plane, ShoppingCart, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Six invented payments. A toy that lets a visitor feel the problem, not a model of a real system. */
const ROUNDS: { icon: LucideIcon; title: string; clue: string; fraud: boolean; why: string }[] = [
  { icon: Coffee, title: '$4.50, coffee', clue: 'Same shop, every weekday', fraud: false, why: 'Just a habit.' },
  { icon: Laptop, title: '$1.00, forty times', clue: 'Forty cards, one laptop, one minute', fraud: true, why: 'Someone is testing stolen cards.' },
  { icon: Plane, title: '$310, hotel in Tokyo', clue: 'Flight to Tokyo bought last week', fraud: false, why: 'It looks odd, but it is a holiday.' },
  { icon: Gift, title: '$1,200, gift cards', clue: '3 am, on a brand-new phone', fraud: true, why: 'Gift cards are a quick way to cash out.' },
  { icon: Home, title: '$1,450, rent', clue: 'Same amount, first of the month', fraud: false, why: 'Big, but completely normal.' },
  { icon: ShoppingCart, title: '$86, groceries', clue: 'New shop, two streets from home', fraud: false, why: 'People try new shops.' },
]

export function FraudGame() {
  const [round, setRound] = useState(-1)
  const [picks, setPicks] = useState<boolean[]>([])
  const focus = useRef<HTMLButtonElement>(null)

  const answered = picks.length > round
  const done = round === ROUNDS.length
  const card = ROUNDS[round]
  const score = picks.filter((p, i) => p === ROUNDS[i].fraud).length

  // The pressed button disappears each turn, so hand focus to the next one.
  useEffect(() => {
    if (round >= 0) focus.current?.focus({ preventScroll: true })
  }, [round, answered])

  const main = 'rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brick'

  return (
    <section aria-labelledby="game-title" className="sunny bg-paper">
      <div className="page-x mx-auto grid max-w-page items-center gap-10 py-20 sm:py-24 lg:grid-cols-2">
        <div>
          <h2 id="game-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">Can you spot the fraud?</h2>
          <p className="mt-5 max-w-[34ch] text-xl text-ink">Six payments, thirty seconds. This is the job my AI helps with.</p>
          <ol aria-label="Your answers" className="mt-8 flex gap-3">
            {ROUNDS.map((r, i) => {
              const state = i >= picks.length ? 'to play' : picks[i] === r.fraud ? 'right' : 'wrong'
              return (
                <li key={r.title} className={cn('grid size-9 place-items-center rounded-full border-2 border-navy font-bold', state === 'right' && 'bg-navy text-white', state === 'wrong' && 'bg-white text-navy')}>
                  <span aria-hidden>{state === 'right' ? '✓' : state === 'wrong' ? '✕' : ''}</span>
                  <span className="sr-only">{`Payment ${i + 1}: ${state}`}</span>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mx-auto flex min-h-[25rem] w-full max-w-md flex-col items-center justify-center rounded-[2rem] bg-white p-8 text-center text-navy" aria-live="polite">
          {round < 0 && (
            <>
              <div className="flex gap-4 text-brick" aria-hidden><Coffee size={44} /><Laptop size={44} /><Gift size={44} /></div>
              <p className="mt-6 text-2xl font-bold">You are on the fraud desk.</p>
              <button type="button" onClick={() => setRound(0)} className={cn(main, 'mt-7')}>Start</button>
            </>
          )}
          {card && (
            <>
              <card.icon size={72} strokeWidth={1.6} className="text-brick" aria-hidden />
              <p className="mt-5 text-3xl font-bold">{card.title}</p>
              <p className="mt-2 text-lg">{card.clue}</p>
              {!answered ? (
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button ref={focus} type="button" onClick={() => setPicks([...picks, false])} className="rounded-full border-2 border-navy px-6 py-3 font-semibold transition-colors hover:bg-navy hover:text-white">Looks fine</button>
                  <button type="button" onClick={() => setPicks([...picks, true])} className="rounded-full border-2 border-brick bg-brick px-6 py-3 font-semibold text-white transition-colors hover:border-navy hover:bg-navy">Stop it</button>
                </div>
              ) : (
                <>
                  <p className="mt-6 text-lg font-semibold">{picks[round] === card.fraud ? 'Right.' : 'Not this time.'} {card.why}</p>
                  <button ref={focus} type="button" onClick={() => setRound(round + 1)} className={cn(main, 'mt-5')}>
                    {round === ROUNDS.length - 1 ? 'See my score' : 'Next payment'}
                  </button>
                </>
              )}
            </>
          )}
          {done && (
            <>
              <p className="display text-8xl">{score}/6</p>
              <p className="mt-4 max-w-[28ch] text-lg">Now picture doing that all day. The platform I built cut false alarms by about 87%.</p>
              <Link href="/stories/fraud/" className={cn(main, 'mt-6')}>See how it works</Link>
              <button ref={focus} type="button" onClick={() => { setPicks([]); setRound(0) }} className="mt-3 px-4 py-2 font-semibold underline underline-offset-4">Play again</button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
