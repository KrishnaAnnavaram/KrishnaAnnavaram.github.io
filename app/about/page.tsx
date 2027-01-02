import type { Metadata } from 'next'
import { Award, GraduationCap, Hand, Link2, ListChecks, Ruler } from 'lucide-react'
import { profile } from '@/data/profile'
import { skillGroups } from '@/data/skills'
import { certifications } from '@/data/certifications'
import { PhotoWall } from '@/components/about/PhotoWall'
import { Chip } from '@/components/ui/Bits'

export const metadata: Metadata = {
  title: 'About me',
  description: 'Photos, beliefs and background: the person behind the work.',
}

const BELIEFS = [
  { icon: Ruler, title: 'Facts first, AI second', tone: 'teal' },
  { icon: Link2, title: 'Always show the source', tone: 'plum' },
  { icon: ListChecks, title: 'Test it, then trust it', tone: 'leaf' },
  { icon: Hand, title: 'A person decides', tone: 'brick' },
]

export default function AboutPage() {
  const h2 = 'display text-[clamp(2.2rem,5vw,4rem)] text-ink'
  return (
    <>
      <section className="page-x mx-auto max-w-page pb-20 pt-14 sm:pt-20">
        <h1 className="display max-w-[12ch] text-[clamp(3rem,8vw,6.5rem)] text-ink">The person behind the work</h1>
        <p className="mt-6 max-w-[40ch] text-xl text-ink-soft">Dreamer, doer, desi in Texas.</p>
        <div className="mt-12"><PhotoWall /></div>
      </section>

      <section aria-labelledby="beliefs" className="page-x mx-auto max-w-page pb-20">
        <h2 id="beliefs" className={h2}>What I believe</h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {BELIEFS.map(({ icon: Icon, title, tone }) => (
            <li key={title} className={`tone-${tone} flex aspect-square flex-col justify-between rounded-2xl p-5 text-white sm:p-7`}>
              <Icon size={56} strokeWidth={1.4} className="text-marigold" aria-hidden />
              <h3 className="text-xl font-bold leading-tight sm:text-2xl">{title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="learned" className="bg-sunken">
        <div className="page-x mx-auto max-w-page py-20">
          <h2 id="learned" className={h2}>Where I learned</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {profile.education.map((e) => (
              <li key={e.institution} className="flex gap-5">
                <GraduationCap size={40} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden />
                <div><h3 className="text-xl font-bold text-ink">{e.institution}</h3><p className="mt-1 text-ink-soft">{e.degree}</p></div>
              </li>
            ))}
            {certifications.map((c) => (
              <li key={c.id} className="flex gap-5">
                <Award size={40} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden />
                <div>
                  <h3 className="text-xl font-bold text-ink">{c.name}</h3>
                  {c.verifyUrl && <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-ink-soft underline underline-offset-4 hover:text-accent">Check it on Credly</a>}
                </div>
              </li>
            ))}
          </ul>
          <details className="mt-14">
            <summary className="cursor-pointer py-2 text-lg font-semibold text-ink">The tools I use</summary>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {skillGroups.map((g) => (
                <div key={g.id}>
                  <h3 className="font-semibold text-ink">{g.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>
    </>
  )
}
