import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { featured, type ProjectWithRepo } from '@/lib/projects'
import { stageComposition } from '@/lib/architecture'
import { StageBar, StageLegend } from '@/components/charts/StageBar'

/**
 * The flagship systems as an index, one row each, the name set large.
 *
 * Every row keeps the composition bar: the system's stages split by who
 * decides at each one, a script, a model or a person. That bar is the
 * argument of the whole portfolio in one glance, so it stays even though
 * everything else on the old tiles went.
 */
export function SystemsIndex() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="page-x mx-auto max-w-page scroll-mt-20 py-24 sm:py-32">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <h2 id="systems-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">
          Systems I&rsquo;ve built
        </h2>
        <p className="max-w-text text-ink-muted">
          Each one splits what a script measured from what a model judged, and ends with what it cannot do.
        </p>
      </div>

      <ul className="mt-14 border-b border-rule">
        {featured.map((p) => (
          <li key={p.slug} className="border-t border-rule">
            <SystemRow project={p} />
          </li>
        ))}
      </ul>

      <Link
        href="/projects/"
        className="group mt-10 inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
      >
        Every project, with filters
        <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </Link>
    </section>
  )
}

function SystemRow({ project: p }: { project: ProjectWithRepo }) {
  const composition = p.diagram ? stageComposition(p.diagram) : null
  const stat = p.evidence?.[0]
  const href = p.problem ? `/projects/${p.slug}/` : p.github?.url

  return (
    <article className="group relative grid gap-6 py-9 sm:py-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
      <div className="min-w-0">
        <p className="text-sm text-ink-faint">
          {p.year}, {p.github?.primaryLanguage ?? p.stack[0]}
        </p>
        <h3 className="display mt-2 text-[clamp(2rem,4.4vw,3.6rem)] text-ink transition-colors duration-300 group-hover:text-accent">
          {href ? (
            <Link
              href={href}
              className="after:absolute after:inset-0 after:content-['']"
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {p.name}
            </Link>
          ) : (
            p.name
          )}
          {href && (
            <ArrowUpRight
              aria-hidden
              className="ml-2 inline size-[0.5em] -translate-x-2 align-[0.15em] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          )}
        </h3>
        <p className="mt-3 max-w-text text-lg text-ink-soft">{p.tagline}</p>
      </div>

      <div className="min-w-0 self-end">
        {stat && (
          <p className="flex items-baseline gap-3">
            <span className="display shrink-0 whitespace-nowrap text-4xl text-ink tabular-nums">{stat.value}</span>
            <span className="text-sm leading-snug text-ink-muted">{stat.label}</span>
          </p>
        )}
        {composition && (
          <div className="mt-5">
            <StageBar composition={composition} name={p.name} />
            <StageLegend composition={composition} className="mt-2.5 text-xs" />
          </div>
        )}
      </div>
    </article>
  )
}
