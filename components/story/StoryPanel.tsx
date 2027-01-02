'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Story } from '@/data/stories'
import { cn } from '@/lib/utils'
import { Scene } from './Scene'

const LAST = 3

/** One priority: a picture that plays through once when seen, and one sentence. */
export function StoryPanel({ story, className, level: H = 'h3' }: { story: Story; className?: string; level?: 'h2' | 'h3' }) {
  // Starts finished, so without JavaScript the picture is the complete one.
  const [step, setStep] = useState(LAST)
  const ref = useRef<HTMLAnchorElement>(null)
  const timers = useRef<number[]>([])

  const play = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timers.current.forEach(clearTimeout)
    timers.current = [0, 1, 2, 3].map((s) => window.setTimeout(() => setStep(s), s * 1100))
  }, [])

  useEffect(() => {
    const pending = timers
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        play()
        observer.disconnect()
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => {
      observer.disconnect()
      pending.current.forEach(clearTimeout)
    }
  }, [play])

  return (
    <Link
      ref={ref}
      href={`/stories/${story.slug}/`}
      onMouseEnter={play}
      className={cn('group flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 text-white sm:p-9', `tone-${story.tone}`, className)}
    >
      <Scene id={story.scene} step={step} className="mx-auto w-full max-w-[34rem]" />
      <span className="mt-6 block">
        <H className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-none">{story.title}</H>
        <span className="mt-3 block max-w-[44ch] text-lg leading-snug">{story.line}</span>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold underline decoration-marigold decoration-2 underline-offset-8">
          See how it works
          <ArrowRight size={18} className="text-marigold transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  )
}
