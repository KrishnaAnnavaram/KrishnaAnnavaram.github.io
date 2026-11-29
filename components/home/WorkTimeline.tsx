import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { experience, formatRoleDate } from '@/data/experience'
import { caseStudies } from '@/data/work'

/**
 * Where he has worked, newest first. This is a real sequence, so it is drawn
 * as one: dates in a rail, a line down the left, and per role the single
 * result the résumé reports for it, linking to the case study when one exists.
 */
export function WorkTimeline() {
  return (
    <section aria-labelledby="work-title" className="border-y border-rule bg-sunken">
      <div className="page-x mx-auto grid max-w-page gap-12 py-24 sm:py-32 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="work-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">
            Where I&rsquo;ve worked
          </h2>
          <p className="mt-5 text-ink-muted">
            Five years in machine learning and NLP, the last two on production LLM systems in healthcare, finance and
            enterprise modernisation.
          </p>
          <Link
            href="/experience/"
            className="group mt-8 inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
          >
            Full experience
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <ol className="relative border-l border-rule-strong">
          {experience.map((role, i) => {
            const study = caseStudies.find((c) => c.roleId === role.id)
            const outcome = study?.outcomes[0]
            // A role with no written case study still shows its first measured result.
            const lead = !study ? role.highlights.find((h) => h.metric) : undefined
            return (
              <li key={role.id} className="relative pb-11 pl-8 last:pb-0 sm:pl-10">
                <span
                  aria-hidden
                  className={
                    i === 0
                      ? 'absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-sunken bg-accent'
                      : 'absolute -left-[5px] top-2 size-2.5 rounded-full bg-rule-strong'
                  }
                />
                <p className="text-sm text-ink-faint tabular-nums">
                  {formatRoleDate(role.start)} to {role.end ? formatRoleDate(role.end) : 'now'}
                </p>
                <h3 className="mt-1 text-2xl text-ink">{role.company}</h3>
                <p className="text-ink-soft">{role.title}</p>
                {outcome && study && (
                  <Link
                    href={`/work/${study.slug}/`}
                    className="group mt-4 flex max-w-xl items-baseline gap-4 rounded-xl border border-rule bg-surface px-5 py-4 transition-colors hover:border-accent"
                  >
                    <span className="display shrink-0 text-3xl text-ink tabular-nums">{outcome.value}</span>
                    <span className="text-sm leading-snug text-ink-muted group-hover:text-ink-soft">
                      {outcome.label}
                      <span className="mt-1 block text-ink transition-colors group-hover:text-accent">
                        {study.title}
                      </span>
                    </span>
                  </Link>
                )}
                {lead && (
                  <p className="mt-4 max-w-xl rounded-xl border border-rule bg-surface px-5 py-4 text-sm leading-snug text-ink-muted">
                    <span className="block text-lg font-semibold text-ink">{lead.metric}</span>
                    <span className="mt-1 block">{lead.text}</span>
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
