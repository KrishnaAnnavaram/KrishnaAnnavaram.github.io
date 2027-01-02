import type { Metadata } from 'next'
import { StoryGrid } from '@/components/home/WhatIDo'

export const metadata: Metadata = {
  title: 'What I do',
  description: 'Four things Krishna Annavaram works on, explained in pictures.',
}

export default function StoriesPage() {
  return (
    <div className="page-x mx-auto max-w-page pb-16 pt-14 sm:pt-20">
      <h1 className="display text-[clamp(3rem,8vw,6.5rem)] text-ink">What I do</h1>
      <p className="mt-5 text-xl text-ink-soft">Pick a picture to see how it works.</p>
      <div className="mt-10"><StoryGrid level="h2" /></div>
    </div>
  )
}
