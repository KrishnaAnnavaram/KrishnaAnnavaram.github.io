import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Instagram } from 'lucide-react'
import { getStory, stories } from '@/data/stories'
import { life } from '@/data/life'
import { profile } from '@/data/profile'
import { DotCount } from '@/components/story/DotCount'
import { WalkThrough } from '@/components/story/WalkThrough'
import { Photo } from '@/components/ui/Photo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => stories.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = getStory((await params).slug)
  return story ? { title: story.title, description: story.line, alternates: { canonical: `/stories/${story.slug}/` } } : {}
}

export default async function StoryPage({ params }: Props) {
  const story = getStory((await params).slug)
  if (!story) notFound()
  const next = stories[(stories.indexOf(story) + 1) % stories.length]

  return (
    <>
      <header className="page-x mx-auto max-w-page pb-12 pt-14 sm:pt-20">
        <h1 className="display max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] text-ink">{story.title}</h1>
        <p className="mt-6 max-w-[46ch] text-xl text-ink-soft">{story.line}</p>
      </header>

      <section aria-label="How it works, step by step" className="page-x mx-auto max-w-page pb-20">
        <WalkThrough story={story} />
      </section>

      <section aria-labelledby="changed" className="bg-sunken">
        <div className="page-x mx-auto max-w-page py-20">
          <h2 id="changed" className="display text-[clamp(2.2rem,5vw,4rem)] text-ink">What changed</h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {story.results.map((r) => <DotCount key={r.label} {...r} />)}
            {story.scene === 'teaching' && <Photo photo={life.teaching} className="aspect-square max-w-xs rounded-2xl object-cover object-bottom" />}
          </div>
          <p className="mt-10 text-sm text-ink-muted">Figures come from my résumé and project records.</p>
        </div>
      </section>

      <section aria-labelledby="deeper" className="page-x mx-auto max-w-page py-20">
        <h2 id="deeper" className="text-2xl font-bold text-ink">Want the technical version?</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {story.deeper.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="inline-block rounded-full border-2 border-rule-strong px-5 py-3 font-semibold text-ink transition-colors hover:border-ink">{d.label}</Link>
            </li>
          ))}
          {story.scene === 'teaching' && (
            <li>
              <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-rule-strong px-5 py-3 font-semibold text-ink transition-colors hover:border-ink"><Instagram size={18} aria-hidden />Instagram</a>
            </li>
          )}
        </ul>
        <Link href={`/stories/${next.slug}/`} className={`tone-${next.tone} group mt-14 flex items-center justify-between gap-6 rounded-[2rem] p-8 text-white sm:p-10`}>
          <span className="display text-[clamp(1.8rem,4vw,3.2rem)] leading-none">Next: {next.title}</span>
          <ArrowRight size={36} className="shrink-0 text-marigold transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </section>
    </>
  )
}
