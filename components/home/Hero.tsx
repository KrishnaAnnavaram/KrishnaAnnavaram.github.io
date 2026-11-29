import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { currentRole } from '@/data/experience'
import { AskButton } from '@/components/assistant/AskButton'

/**
 * The first screen is a photograph, not a layout: the evening portrait fills
 * the right of the viewport and fades into the same navy as the suit, and the
 * name is set large enough to read as the title of it.
 *
 * It is always night here, whatever theme the reader chose (`.night`), so the
 * photo and the type never fight. It slides under the sticky header (-mt-16),
 * which goes transparent with light text while it floats over this section.
 *
 * Nothing waits on JavaScript. The entrance is CSS keyframes on transform and
 * filter only, so the photo and the name are painted on the first frame and
 * LCP is not held back by an opacity fade.
 */
export function Hero() {
  const evening = profile.photos.find((p) => p.caption === 'Evening') ?? profile.photos[0]

  return (
    <section aria-labelledby="hero-title" className="night relative isolate -mt-16 overflow-hidden bg-paper">
      {/* ── Photograph ───────────────────────────────────────────────────── */}
      {/* Width follows the viewport height on wide screens, so the photo is
          never cropped to a letterbox that cuts off his face. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[68svh] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_98%)] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[min(58%,105svh)] lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_34%)]">
        <picture>
          <source srcSet={`${evening.src}.webp`} type="image/webp" />
          <img
            src={`${evening.src}.jpg`}
            alt={evening.alt}
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="hero-photo size-full object-cover object-[50%_30%] lg:object-[50%_18%]"
          />
        </picture>
      </div>

      {/* ── Words ────────────────────────────────────────────────────────── */}
      <div className="page-x relative mx-auto flex min-h-[100svh] max-w-page flex-col justify-end pb-14 pt-[56svh] sm:pb-20 lg:pt-32">
        {/* Streetlight: one warm pool behind the name, the only amber on the
            site. It ties the type to the light in the photograph. */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 -z-10 size-[38rem] -translate-x-1/3 translate-y-1/4 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--color-amber)_13%,transparent),transparent)]"
        />
        <p className="fade-in flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft" style={delay(500)}>
          <span className="live-dot" aria-hidden />
          <span>
            {currentRole.title} at {currentRole.company}
          </span>
          <span className="text-ink-faint">in {profile.location}</span>
        </p>

        <h1 id="hero-title" className="display mt-5 text-[clamp(3.6rem,11.5vw,10.5rem)] text-ink">
          <span className="rise-mask">
            <span className="rise" style={delay(120)}>
              Krishna
            </span>
          </span>
          <span className="rise-mask">
            <span className="rise" style={delay(240)}>
              Annavaram
            </span>
          </span>
        </h1>

        <p className="fade-in mt-7 max-w-[26ch] text-2xl leading-snug text-ink-soft sm:text-3xl" style={delay(650)}>
          I build AI agents that show their work, and a person signs off before anything ships.
        </p>

        <div className="fade-in mt-9 flex flex-wrap items-center gap-2.5" style={delay(800)}>
          <Link
            href="/#systems"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors duration-[var(--duration-base)] hover:bg-accent"
          >
            See the systems
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-rule-strong bg-paper/40 px-5 py-3 text-sm text-ink backdrop-blur transition-colors duration-[var(--duration-base)] hover:border-ink"
          >
            Résumé
            <ArrowUpRight
              size={15}
              className="text-ink-faint transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
              aria-hidden
            />
          </a>
          <AskButton />
        </div>

        <ul className="fade-in mt-8 flex flex-wrap items-center gap-1" style={delay(950)}>
          {[
            { href: profile.socials.github, label: 'GitHub', icon: Github },
            { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
            { href: `mailto:${profile.socials.email}`, label: 'Email', icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="-ml-3 mr-3 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-surface/70 hover:text-ink"
              >
                <Icon size={14} aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function delay(ms: number) {
  return { '--d': `${ms}ms` } as React.CSSProperties
}
