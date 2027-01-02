import type { Metadata } from 'next'
import Link from 'next/link'
import { experience, formatRoleDate } from '@/data/experience'
import { caseStudies } from '@/data/work'
import { profile } from '@/data/profile'
import { STOPS } from '@/data/journey'
import { Journey } from '@/components/home/Journey'
import { Chip } from '@/components/ui/Bits'

export const metadata: Metadata = {
  title: 'My journey',
  description: 'From a first job in India to building AI in Texas: six stops, one line each.',
}

export default function ExperiencePage() {
  return (
    <>
      <section className="page-x mx-auto max-w-page pb-20 pt-14 sm:pt-20">
        <h1 className="display max-w-[14ch] text-[clamp(3rem,8vw,6.5rem)] text-ink">From India to Texas</h1>
        <p className="mt-6 text-xl text-ink-soft">Tap a stop to see what I did there.</p>
        <div className="mt-10 rounded-[2rem] bg-sunken p-5 sm:p-10"><Journey /></div>
      </section>

      <section aria-labelledby="roles" className="page-x mx-auto max-w-page pb-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="roles" className="display text-[clamp(2.2rem,5vw,4rem)] text-ink">The details</h2>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-accent">Résumé</a>
        </div>
        <ol className="mt-8">
          {experience.map((role) => {
            const stop = STOPS.find((s) => s.id === role.id)
            const related = caseStudies.filter((c) => c.roleId === role.id)
            return (
              <li key={role.id} id={role.id} className="scroll-mt-24 border-t-2 border-rule py-8">
                <div className="flex gap-5">
                  {stop && <stop.icon size={40} strokeWidth={1.5} className="mt-1 shrink-0 text-accent" aria-hidden />}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-2xl font-bold text-ink">{role.company}</h3>
                    <p className="mt-1 text-ink-soft">{role.title}, {formatRoleDate(role.start)} to {formatRoleDate(role.end)}</p>
                    <details className="mt-3">
                      <summary className="cursor-pointer py-1 font-semibold text-accent">Technical details<span className="sr-only"> for {role.company}</span></summary>
                      <p className="mt-4 max-w-text text-ink-soft">{role.summary}</p>
                      <ul className="mt-5 max-w-text list-disc space-y-3 pl-5 text-sm text-ink-soft">
                        {role.highlights.map((h) => (
                          <li key={h.text}>{h.text}{h.metric && <strong className="mt-0.5 block text-ink">{h.metric}</strong>}</li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-1.5">{role.stack.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                      {related.map((c) => (
                        <p key={c.slug} className="mt-5"><Link href={`/work/${c.slug}/`} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">{c.title}</Link></p>
                      ))}
                    </details>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
