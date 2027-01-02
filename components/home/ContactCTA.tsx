import { Instagram, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'

export function ContactCTA() {
  const skyline = profile.photos.find((p) => p.caption === 'Skyline') ?? profile.photos[0]
  const quiet = 'inline-flex items-center gap-2 rounded-full border-2 border-rule-strong px-6 py-3 font-semibold text-ink transition-colors hover:border-ink'

  return (
    <section aria-labelledby="contact-title" className="night relative isolate overflow-hidden bg-paper">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[46%] [mask-image:linear-gradient(to_right,transparent,#000_55%)] md:block">
        <picture>
          <source srcSet={`${skyline.src}.webp`} type="image/webp" />
          <img src={`${skyline.src}.jpg`} alt="" width={800} height={1000} loading="lazy" decoding="async" className="size-full object-cover object-[50%_35%]" />
        </picture>
      </div>
      <div className="page-x mx-auto max-w-page py-24 sm:py-32">
        <h2 id="contact-title" className="display text-[clamp(3.4rem,9vw,7.5rem)] text-ink">Say hello.</h2>
        <p className="mt-5 max-w-[30ch] text-xl text-ink-soft">Have an idea, a role or a question? I read every message.</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.socials.email}`} className="inline-flex items-center gap-2 rounded-full bg-marigold px-6 py-3.5 font-semibold text-navy transition-colors hover:bg-white">
            <Mail size={18} aria-hidden />Email me
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className={quiet}><Linkedin size={18} aria-hidden />LinkedIn</a>
          <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className={quiet}><Instagram size={18} aria-hidden />Instagram</a>
        </div>
      </div>
    </section>
  )
}
