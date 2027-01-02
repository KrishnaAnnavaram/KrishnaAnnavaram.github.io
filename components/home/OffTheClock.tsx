import Link from 'next/link'
import { Instagram } from 'lucide-react'
import { life } from '@/data/life'
import { profile } from '@/data/profile'
import { Photo } from '@/components/ui/Photo'

export function OffTheClock() {
  return (
    <section aria-labelledby="life-title" className="page-x mx-auto max-w-page py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="life-title" className="display text-[clamp(2.6rem,6vw,5rem)] text-ink">Off the clock</h2>
        <Link href="/about/" className="text-lg font-semibold text-ink underline decoration-marigold-deep decoration-4 underline-offset-8 hover:text-accent">See more photos</Link>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:grid-rows-2">
        <Photo photo={life.stockyards} className="h-full rounded-2xl object-cover lg:max-h-none" />
        <div className="col-span-2 row-start-1 lg:col-start-2"><Photo photo={life.gulf} className="aspect-[2/1] h-full rounded-2xl object-cover" /></div>
        <Photo photo={life.capitol} className="h-full rounded-2xl object-cover" />
        <Photo photo={life.hornbill} className="h-full rounded-2xl object-cover" />
        <div className="lg:col-start-4 lg:row-start-2"><Photo photo={life.sanAntonio} className="h-full rounded-2xl object-cover" /></div>
        <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="tone-plum col-span-2 flex lg:col-start-2 lg:row-start-2 flex-col justify-between gap-8 rounded-2xl p-7 text-white sm:p-9">
          <Instagram size={52} strokeWidth={1.6} className="text-marigold" aria-hidden />
          <span>
            <span className="display block text-[clamp(1.7rem,3.6vw,3rem)] leading-none">@krishannavaram</span>
            <span className="mt-3 block text-lg">Short, true stories about people who kept going.</span>
          </span>
        </a>
      </div>
    </section>
  )
}
