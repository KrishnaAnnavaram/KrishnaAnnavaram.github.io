import type { SceneId } from '@/data/stories'

/**
 * The diagrams. Each scene is one set of shapes that rearranges itself across
 * four steps, so the reader watches the same things change instead of comparing
 * four drawings. `step` is the only input; CSS transitions do the moving.
 *
 * Decorative to assistive tech: the step title and line beside it say the same.
 */
const SUN = 'var(--color-marigold)'
const ease = 'transform .7s cubic-bezier(.22,1,.36,1), opacity .5s, fill .5s, stroke .5s'

const at = (x: number, y: number, s = 1, r = 0, delay = 0): React.CSSProperties => ({
  transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`,
  transition: ease,
  transitionDelay: `${delay}ms`,
})
const show = (on: boolean, delay = 0): React.CSSProperties => ({
  opacity: on ? 1 : 0,
  transition: ease,
  transitionDelay: on ? `${delay}ms` : '0ms',
})

function Person({ fill = '#fff' }: { fill?: string }) {
  return (
    <g fill={fill}>
      <circle cy={-22} r={17} />
      <path d="M-32 34a32 32 0 0 1 64 0z" />
    </g>
  )
}

function Tick({ r = 18 }: { r?: number }) {
  return (
    <g>
      <circle r={r} fill={SUN} />
      <path d={`M${-r * 0.42} 0l${r * 0.3} ${r * 0.34} ${r * 0.56}-${r * 0.64}`} fill="none" stroke="#14213d" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

/* 60 alerts, 8 of them real: 52 of 60 cleared is the same 87% as the result. */
const REAL = [5, 13, 22, 28, 37, 43, 51, 58]
function Fraud({ step }: { step: number }) {
  return (
    <>
      {Array.from({ length: 60 }, (_, i) => {
        const real = REAL.indexOf(i)
        const gx = 46 + (i % 12) * 35
        const gy = 62 + Math.floor(i / 12) * 44
        if (real < 0)
          return (
            <circle key={i} r={11} fill="#fff" style={{ ...at(gx, gy, step ? 0.32 : 1, 0, step === 1 ? (i % 12) * 30 : 0), opacity: step > 1 ? 0.16 : step ? 0.4 : 0.85 }} />
          )
        const grouped = step >= 2
        const x = grouped ? 70 + (real % 4) * 50 : gx
        const y = grouped ? 120 + Math.floor(real / 4) * 62 : gy
        return <circle key={i} r={11} fill={step ? SUN : '#fff'} opacity={step ? 1 : 0.85} style={at(x, y, grouped ? 1.35 : 1)} />
      })}
      <g style={show(step >= 2)}>
        <rect x={34} y={84} width={222} height={134} rx={18} fill="none" stroke={SUN} strokeWidth={4} />
      </g>
      <g style={show(step >= 3, 250)}>
        <path d="M270 151h62" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeDasharray="2 12" />
        <g transform="translate(392 158) scale(1.35)"><Person /></g>
        <g transform="translate(434 112)"><Tick r={22} /></g>
      </g>
    </>
  )
}

const MESS = [[90, 210, -24], [160, 232, 14], [226, 214, -8], [298, 236, 32], [372, 216, -16], [136, 160, 40], [232, 150, -30], [326, 158, 12], [246, 96, 48]]
const GRAPH = [[72, 150], [158, 78], [158, 222], [240, 150], [322, 78], [322, 222], [404, 150], [404, 60], [240, 250]]
const LINKS = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [4, 7], [2, 8]]
function Legacy({ step }: { step: number }) {
  return (
    <>
      <g style={show(step === 1 || step === 2, 250)} stroke="#fff" strokeWidth={3} opacity={0.7}>
        {LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={GRAPH[a][0]} y1={GRAPH[a][1]} x2={GRAPH[b][0]} y2={GRAPH[b][1]} />
        ))}
      </g>
      {MESS.map(([mx, my, r], i) => {
        const [x, y, rot, s] =
          step === 0 ? [mx, my, r, 1]
          : step < 3 ? [GRAPH[i][0], GRAPH[i][1], 0, step === 2 && i === 3 ? 1.25 : 0.8]
          : [164 + (i % 3) * 76, 74 + Math.floor(i / 3) * 76, 0, 1.15]
        const lit = step === 3 || (step === 2 && i === 3)
        return (
          <g key={i} style={at(x, y, s, rot, step === 3 ? i * 50 : 0)}>
            <rect x={-28} y={-28} width={56} height={56} rx={step === 3 ? 12 : 5} fill={lit ? SUN : '#fff'} style={{ transition: ease }} />
            <path d="M-16-11h22M-16 0h32M-16 11h15" stroke={lit ? '#14213d' : 'var(--color-teal)'} strokeWidth={4} strokeLinecap="round" />
          </g>
        )
      })}
      <g style={show(step === 2, 350)}>
        <g transform="translate(240 84) scale(.85)"><Person fill={SUN} /></g>
      </g>
      <g style={show(step === 3, 550)}><g transform="translate(354 50)"><Tick r={24} /></g></g>
    </>
  )
}

const FACTS = [[230, 70], [316, 46], [396, 92], [412, 180], [342, 236], [250, 222], [318, 142]]
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [6, 0], [6, 2], [6, 4]]
const BAD = [2, 5]
function Health({ step }: { step: number }) {
  return (
    <>
      <g transform="translate(92 168) scale(1.5)">
        <Person />
        <path d="M-10 6v10a10 10 0 0 0 20 0V6" fill="none" stroke="var(--color-leaf)" strokeWidth={4} strokeLinecap="round" />
      </g>
      <g style={show(step === 0)}>
        <path d="M122 92a30 30 0 1 1 22 12l-22 12z" fill={SUN} />
        <text x={148} y={87} textAnchor="middle" fontSize={34} fontWeight={700} fill="#14213d">?</text>
      </g>
      <g style={show(step >= 1, 150)} stroke="#fff" strokeWidth={3}>
        <line x1={142} y1={160} x2={318} y2={142} stroke={SUN} strokeWidth={4} />
        {EDGES.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={FACTS[a][0]} y1={FACTS[a][1]} x2={FACTS[b][0]} y2={FACTS[b][1]} opacity={step >= 2 && (BAD.includes(a) || BAD.includes(b)) ? 0.12 : 0.7} />
        ))}
      </g>
      {FACTS.map(([x, y], i) => {
        const out = step >= 2 && BAD.includes(i)
        return (
          <g key={i} style={{ ...at(x, y, i === 6 && step >= 1 ? 1.5 : 1), opacity: step === 0 ? 0.35 : 1 }}>
            <circle r={18} fill={out ? 'var(--color-leaf)' : i === 6 && step >= 1 ? SUN : '#fff'} stroke="#fff" strokeWidth={out ? 3 : 0} style={{ transition: ease }} />
            <path d="M-7-7 7 7M7-7-7 7" stroke="#fff" strokeWidth={4} strokeLinecap="round" style={show(out)} />
          </g>
        )
      })}
      <g style={show(step >= 3, 200)}><g transform="translate(154 86)"><Tick r={28} /></g></g>
    </>
  )
}

function Teaching({ step }: { step: number }) {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => {
        const x = 64 + (i % 5) * 88
        const y = 152 + Math.floor(i / 5) * 82
        const first = i === 2
        const on = first || step >= 1
        const lit = step >= 2
        return (
          <g key={i}>
            <g style={{ ...at(first && step === 0 ? 240 : x, first && step === 0 ? 190 : y, first && step === 0 ? 1.8 : 0.9, 0, i * 35), opacity: on ? 1 : 0 }}>
              <Person fill={lit ? SUN : '#fff'} />
            </g>
          </g>
        )
      })}
      <g style={show(step === 0)}>
        <text x={312} y={112} fontSize={72} fontWeight={700} fill={SUN}>?</text>
      </g>
      <g style={show(step === 1 || step === 2)}>
        <rect x={150} y={22} width={180} height={74} rx={10} fill="#fff" />
        <path d="M172 46h84M172 64h128" stroke="var(--color-plum)" strokeWidth={6} strokeLinecap="round" />
      </g>
      <g style={show(step === 3, 200)}>
        {[[108, 78, 0.9], [240, 58, 1.5], [372, 78, 0.9]].map(([x, y, s]) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 20C-34-4-20-26 0-10 20-26 34-4 0 20z" fill={SUN} />
        ))}
      </g>
    </>
  )
}

const SCENES = { fraud: Fraud, legacy: Legacy, health: Health, teaching: Teaching }

export function Scene({ id, step, className }: { id: SceneId; step: number; className?: string }) {
  const Drawing = SCENES[id]
  return (
    <svg viewBox="0 0 480 290" className={className} aria-hidden focusable="false">
      <Drawing step={step} />
    </svg>
  )
}
