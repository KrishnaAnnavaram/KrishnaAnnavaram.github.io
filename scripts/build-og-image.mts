/**
 * Renders the link-preview card to `public/og.png` at build time.
 *
 * Next's `opengraph-image.tsx` convention emits the image at a path with no
 * extension, which GitHub Pages serves as `application/octet-stream` and
 * preview crawlers reject. Writing a real `.png` avoids that.
 *
 *   npx tsx scripts/build-og-image.mts
 */
import { ImageResponse } from 'next/og'
import { writeFile, readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { profile } from '../data/profile'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/* From globals.css; satori cannot read CSS variables. */
const MARIGOLD = '#f9b52b'
const NAVY = '#14213d'

/* Inlined as JPEG: satori cannot fetch relative paths or decode WebP. */
const photo = `data:image/jpeg;base64,${(await readFile(resolve(root, 'public/images/life/san-antonio.jpg'))).toString('base64')}`

const text = (children: string, style: object) => ({ type: 'div', props: { style, children } })

const card = {
  type: 'div',
  props: {
    style: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: MARIGOLD, color: NAVY, padding: '0 80px' },
    children: [
      {
        type: 'div',
        props: {
          style: { display: 'flex', flexDirection: 'column', width: 620 },
          children: [
            text('Hi, I’m Krishna.', { fontSize: 88, letterSpacing: -3, lineHeight: 1 }),
            text('I build AI that clears the busywork, shows its reasoning, and leaves the big decisions to people.', { fontSize: 36, lineHeight: 1.3, marginTop: 32 }),
            text(profile.name, { fontSize: 26, marginTop: 36 }),
          ],
        },
      },
      {
        type: 'div',
        props: {
          style: { display: 'flex', background: '#fff', padding: '16px 16px 56px', transform: 'rotate(4deg)' },
          children: [{ type: 'img', props: { src: photo, width: 340, height: 425 } }],
        },
      },
    ],
  },
}

const buffer = Buffer.from(await new ImageResponse(card as never, { width: 1200, height: 630 }).arrayBuffer())
await writeFile(resolve(root, 'public/og.png'), buffer)
console.log(`og card, ${(buffer.length / 1024).toFixed(1)} kB`)
