'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { featuredCertifications } from '@/data/certifications'

const firstSentence = (s: string) => s.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? s

/**
 * The page's one scroll transition. On wide screens the portrait is pinned on
 * the left and the chapters scroll past it; as each chapter crosses the middle
 * of the viewport the photograph cross-dissolves to the one that belongs to it.
 *
 * Without JavaScript, or before hydration, the first frame is shown and the
 * chapters read as ordinary sections. Under reduced motion the swap is instant
 * (the global rule zeroes the transition).
 */
export function AboutChapters() {
  const photos = profile.photos
  const paragraphs = profile.positioning.split(/\n\n+/)

  const chapters = [
    {
      title: 'How I work',
      photo: 0,
      body: (
        <>
          <p>{paragraphs[0]}</p>
          <p>{paragraphs[paragraphs.length - 1]}</p>
        </>
      ),
    },
    {
      title: 'What I hold to',
      photo: 1,
      body: (
        <ul className="space-y-5">
          {profile.principles.map((pr) => (
            <li key={pr.title}>
              <span className="block text-lg font-semibold text-ink">{pr.title}</span>
              {firstSentence(pr.description)}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Education and certifications',
      photo: 1,
      body: (
        <ul className="space-y-5">
          {profile.education.map((e) => (
            <li key={e.institution}>
              <span className="block text-lg font-semibold text-ink">{e.institution}</span>
              {e.degree}, {e.focus}
            </li>
          ))}
          {featuredCertifications.map((c) => (
            <li key={c.id}>
              <span className="block text-lg font-semibold text-ink">
                {c.verifyUrl ? (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-accent decoration-1 underline-offset-4 hover:text-accent"
                  >
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </span>
              {c.issuer}
              {c.verifyUrl ? ', verified on Credly' : ''}
            </li>
          ))}
        </ul>
      ),
    },
  ]

  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    refs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const activePhoto = chapters[active]?.photo ?? 0

  return (
    <section aria-labelledby="about-title" className="page-x mx-auto max-w-page py-24 sm:py-32">
      <h2 id="about-title" className="sr-only">
        About {profile.firstName}
      </h2>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20">
        {/* Pinned frame */}
        <div className="lg:sticky lg:top-[max(6rem,calc(50svh-21rem))] lg:h-[min(calc(100svh-8rem),42rem)] lg:self-start">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] bg-sunken lg:mx-0 lg:h-full lg:max-w-none lg:aspect-auto">
            {photos.slice(0, 2).map((ph, i) => (
              <picture key={ph.src}>
                <source srcSet={`${ph.src}.webp`} type="image/webp" />
                <img
                  src={`${ph.src}.jpg`}
                  alt={i === activePhoto ? ph.alt : ''}
                  aria-hidden={i !== activePhoto}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  data-active={i === activePhoto}
                  className="chapter-photo absolute inset-0 size-full object-cover object-[50%_30%]"
                />
              </picture>
            ))}
          </div>
        </div>

        {/* Chapters */}
        <div>
          {chapters.map((c, i) => (
            <article
              key={c.title}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-index={i}
              className="flex flex-col justify-center border-t border-rule py-12 first:border-t-0 first:pt-0 lg:min-h-[78svh] lg:py-16"
            >
              <h3 className="display text-[clamp(2.2rem,4.5vw,3.8rem)] text-ink">{c.title}</h3>
              <div className="mt-6 max-w-text space-y-5 text-lg leading-relaxed text-ink-soft">{c.body}</div>
            </article>
          ))}

          <Link href="/about/" className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-accent">
            More about me
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
