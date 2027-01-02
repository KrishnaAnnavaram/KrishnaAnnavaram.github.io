import { ArrowRight, Linkedin, Mail } from 'lucide-react'
import Link from 'next/link'
import { profile } from '@/data/profile'

/**
 * The page ends where it began: at night. Same navy as the hero, the skyline
 * portrait glowing through on the right, and one obvious thing to do.
 */
export function ContactCTA() {
  const skyline = profile.photos.find((p) => p.caption === 'Skyline') ?? profile.photos[0]

  return (
    <section aria-labelledby="contact-title" className="night relative isolate overflow-hidden bg-paper">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[46%] [mask-image:linear-gradient(to_right,transparent,#000_55%)] md:block">
        <picture>
          <source srcSet={`${skyline.src}.webp`} type="image/webp" />
          <img
            src={`${skyline.src}.jpg`}
            alt=""
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-[50%_35%] opacity-80"
          />
        </picture>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 -z-20 size-[36rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--color-amber)_14%,transparent),transparent)]"
      />

      <div className="page-x mx-auto max-w-page py-28 sm:py-36">
        <p className="flex items-center gap-3 text-sm text-ink-soft">
          <span className="live-dot" aria-hidden />
          {profile.availability}
        </p>
        <h2 id="contact-title" className="display mt-6 max-w-[14ch] text-[clamp(2.8rem,7vw,6rem)] text-ink">
          Building something that has to hold up?
        </h2>
        <p className="mt-6 max-w-[40ch] text-lg text-ink-soft">
          Email is the fastest way to reach me. I read every message.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.socials.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-colors hover:bg-accent"
          >
            <Mail size={16} aria-hidden />
            Email me
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-6 py-3.5 text-ink transition-colors hover:border-ink"
          >
            <Linkedin size={16} aria-hidden />
            LinkedIn
          </a>
          <Link
            href="/contact/"
            className="group inline-flex items-center gap-2 px-3 py-3.5 text-ink-soft transition-colors hover:text-ink"
          >
            Other ways to reach me
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
