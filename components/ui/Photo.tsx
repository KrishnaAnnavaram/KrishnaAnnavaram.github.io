import type { LifePhoto } from '@/data/life'
import { cn } from '@/lib/utils'

export function Photo({ photo, className, eager }: { photo: LifePhoto; className?: string; eager?: boolean }) {
  return (
    <picture>
      <source srcSet={`${photo.src}.webp`} type="image/webp" />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; <picture> needs a plain img */}
      <img
        src={`${photo.src}.jpg`}
        alt={photo.alt}
        width={photo.w}
        height={photo.h}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={cn('block w-full', className)}
      />
    </picture>
  )
}
