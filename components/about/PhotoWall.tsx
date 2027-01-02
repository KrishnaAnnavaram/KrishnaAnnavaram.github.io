'use client'

import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { wall } from '@/data/life'
import { Photo } from '@/components/ui/Photo'

/** Tap a photo to see it large. The browser's own <dialog> handles focus and Escape. */
export function PhotoWall() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(wall[0])

  return (
    <>
      <ul className="columns-2 gap-4 lg:columns-3">
        {wall.map((photo) => (
          <li key={photo.src} className="mb-4 break-inside-avoid">
            <button type="button" aria-label={`Enlarge: ${photo.caption}`} onClick={() => { setOpen(photo); dialog.current?.showModal() }} className="group relative block w-full overflow-hidden rounded-2xl">
              <Photo photo={photo} className="h-auto transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-semibold text-navy">{photo.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label={open.caption} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto max-h-[92svh] max-w-[92vw] overflow-visible rounded-2xl bg-transparent backdrop:bg-black/80">
        <Photo photo={open} className="max-h-[88svh] w-auto max-w-full rounded-2xl" />
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white text-navy"><X size={20} aria-hidden /></button>
      </dialog>
    </>
  )
}
