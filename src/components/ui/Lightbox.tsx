'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Close } from './Icons'
import { Portal } from './Portal'
import type { GalleryItem } from '@/content/gallery'

type Props = { items: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const item = items[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  if (!item) return null

  return (
    <Portal>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Galería de imágenes"
        className="fixed inset-0 z-[80] flex flex-col bg-ink/92 backdrop-blur-md [animation:fade-in_.4s_ease]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
          touchX.current = null
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 text-cream sm:px-8">
          <p className="text-sm tracking-[0.2em] text-cream/70">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid size-12 place-items-center rounded-full bg-cream/10 transition hover:bg-cream/20"
            aria-label="Cerrar"
          >
            <Close />
          </button>
        </div>
        <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
          {item.src && (
            <Image
              key={item.src + index}
              src={item.src}
              alt={item.alt}
              fill
              sizes="100vw"
              quality={90}
              className="object-contain p-4 [animation:fade-in_.5s_ease] sm:p-10"
            />
          )}
          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-ink transition hover:bg-cream sm:left-8"
            aria-label="Anterior"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-ink transition hover:bg-cream sm:right-8"
            aria-label="Siguiente"
          >
            <ChevronRight />
          </button>
        </div>
        <div className="px-5 pb-6 pt-3 text-center text-cream sm:px-8">
          {item.title && <p className="font-serif text-2xl">{item.title}</p>}
          <p className="mt-1 text-sm text-cream/65">
            {item.category} · {item.alt}
          </p>
        </div>
      </div>
    </Portal>
  )
}
