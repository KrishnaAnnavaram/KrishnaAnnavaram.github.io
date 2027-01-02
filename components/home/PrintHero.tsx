'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { Github, Instagram, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { currentRole } from '@/data/experience'
import { life, type LifePhoto } from '@/data/life'
import { AskButton } from '@/components/assistant/AskButton'
import { Photo } from '@/components/ui/Photo'

/**
 * A table with photo prints on it. The prints are the navigation: each one is
 * a link, and with a mouse they can also be pushed around. Touch keeps its
 * normal scrolling, so on a phone they are simply links.
 */
const PRINTS: { photo: LifePhoto; label: string; href: string; x: number; y: number; r: number; w: number }[] = [
  { photo: life.portrait, label: 'What I do', href: '/stories/', x: 0, y: 1, r: -6, w: 34 },
  { photo: life.teaching, label: 'Teaching', href: '/stories/teaching/', x: 66, y: 0, r: 5, w: 33 },
  { photo: life.hornbill, label: 'Off the clock', href: '/about/', x: 2, y: 53, r: 4, w: 33 },
  { photo: life.graduation, label: 'My journey', href: '/experience/', x: 64, y: 52, r: -4, w: 34 },
  { photo: life.sanAntonio, label: 'Say hello', href: '/contact/', x: 32, y: 23, r: 2, w: 36 },
]

export function PrintHero() {
  const top = useRef(10)
  const moved = useRef(false)

  function grab(e: React.PointerEvent<HTMLAnchorElement>) {
    moved.current = false
    if (e.pointerType === 'touch' || e.button !== 0) return
    const el = e.currentTarget
    const startX = e.clientX - Number(el.dataset.dx ?? 0)
    const startY = e.clientY - Number(el.dataset.dy ?? 0)
    const originX = e.clientX
    const originY = e.clientY

    const move = (ev: PointerEvent) => {
      if (!moved.current && Math.hypot(ev.clientX - originX, ev.clientY - originY) < 6) return
      if (!moved.current) {
        moved.current = true
        el.style.zIndex = String(++top.current)
        el.classList.add('is-held')
      }
      el.dataset.dx = String(ev.clientX - startX)
      el.dataset.dy = String(ev.clientY - startY)
      el.style.translate = `${el.dataset.dx}px ${el.dataset.dy}px`
    }
    const drop = () => {
      el.classList.remove('is-held')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', drop)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', drop)
  }

  return (
    <section aria-labelledby="hero-title" className="sunny relative -mt-16 overflow-hidden bg-paper">
      <div className="page-x mx-auto grid max-w-page items-center gap-8 pb-14 pt-24 lg:min-h-[100svh] lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-10">
        <div className="relative z-10">
          <h1 id="hero-title" className="display text-[clamp(3.4rem,8.2vw,7.6rem)] text-ink">
            Hi, I’m Krishna.
          </h1>
          <p className="mt-6 max-w-[27ch] text-[clamp(1.4rem,2.3vw,2.05rem)] font-medium leading-[1.25] text-ink">
            I build AI that clears the busywork, shows its reasoning, and leaves the big decisions to people.
          </p>
          <p className="mt-5 text-ink-soft">
            {currentRole.title} at {currentRole.company}, living in {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#what-i-do" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-accent">
              See what I do
            </Link>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white">
              Résumé
            </a>
            <AskButton variant="outline" />
          </div>

          <ul className="-ml-3 mt-6 flex flex-wrap">
            {[
              { href: profile.socials.instagram, label: 'Instagram', icon: Instagram },
              { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
              { href: profile.socials.github, label: 'GitHub', icon: Github },
              { href: `mailto:${profile.socials.email}`, label: 'Email', icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 font-medium text-ink hover:underline"
                >
                  <Icon size={18} aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Photo shortcuts" className="relative mx-auto aspect-[1/1.02] w-full max-w-[44rem]">
          {PRINTS.map((p, i) => (
            <Link
              key={p.label}
              href={p.href}
              draggable={false}
              onPointerDown={grab}
              onClick={(e) => moved.current && e.preventDefault()}
              className="print"
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, '--r': `${p.r}deg`, '--d': `${i * 90}ms`, zIndex: i + 1 } as React.CSSProperties}
            >
              <Photo photo={p.photo} eager className="aspect-[4/5] object-cover" />
              <span className="print-label">{p.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
