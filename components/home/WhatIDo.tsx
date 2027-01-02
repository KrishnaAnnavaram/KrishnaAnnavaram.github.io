import { stories } from '@/data/stories'
import { StoryPanel } from '@/components/story/StoryPanel'

const SPAN = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export function StoryGrid({ level }: { level?: 'h2' | 'h3' }) {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {stories.map((s, i) => (
        <StoryPanel key={s.slug} story={s} level={level} className={SPAN[i]} />
      ))}
    </div>
  )
}

export function WhatIDo() {
  return (
    <section id="what-i-do" aria-labelledby="what-title" className="page-x mx-auto max-w-page scroll-mt-16 py-20 sm:py-28">
      <h2 id="what-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">What I do</h2>
      <div className="mt-10"><StoryGrid /></div>
    </section>
  )
}
