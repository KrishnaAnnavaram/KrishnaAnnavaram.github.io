import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPostMeta } from '@/lib/writing'

/**
 * The three newest posts, as a plain list. Among the AI and ML practitioners
 * studied in docs/PORTFOLIO_PATTERN_STUDY.md, writing was the one thing every
 * site had, so it gets a place on the home page, kept short.
 */
export function LatestWriting() {
  const posts = getPostMeta().slice(0, 3)
  if (posts.length === 0) return null

  return (
    <section aria-labelledby="writing-title" className="page-x mx-auto max-w-page py-24 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="writing-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">
          Writing
        </h2>
        <Link href="/writing/" className="group inline-flex items-center gap-2 text-ink transition-colors hover:text-accent">
          All writing
          <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>

      <ul className="mt-12 border-b border-rule">
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-rule">
            <article className="group relative grid gap-2 py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-10">
              <p className="pt-1 text-sm text-ink-faint tabular-nums">
                <time dateTime={post.date}>
                  {new Date(`${post.date}T00:00:00Z`).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}
                </time>
              </p>
              <div className="min-w-0">
                <h3 className="text-2xl text-ink transition-colors duration-300 group-hover:text-accent">
                  <Link href={`/writing/${post.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-text text-ink-muted">{post.excerpt}</p>
                <p className="mt-2 text-sm text-ink-faint">{post.readTime} min read</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
