'use client'

import { useMemo, useState } from 'react'
import { Media } from '@/components/ui/Media'
import { Plus } from '@/components/ui/Icons'
import { Lightbox } from '@/components/ui/Lightbox'
import { gallery, galleryCategories, type GalleryCategory } from '@/content/gallery'
import { cn } from '@/lib/cn'
import { gsap } from '@/components/motion/gsap'

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategory | 'Todos'>('Todos')
  const [open, setOpen] = useState<number | null>(null)
  const items = useMemo(() => (filter === 'Todos' ? gallery : gallery.filter((g) => g.category === filter)), [filter])

  const change = (f: GalleryCategory | 'Todos') => {
    if (f === filter) return
    gsap.to('[data-gallery-item]', {
      autoAlpha: 0,
      y: 12,
      duration: 0.25,
      stagger: 0.02,
      onComplete: () => {
        setFilter(f)
        requestAnimationFrame(() =>
          gsap.fromTo('[data-gallery-item]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out' }),
        )
      },
    })
  }

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar por categoría">
        {(['Todos', ...galleryCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={filter === c}
            onClick={() => change(c)}
            className={cn(
              'rounded-full border px-5 py-2.5 text-sm transition-colors duration-500',
              filter === c ? 'border-ink bg-ink text-cream' : 'border-line bg-cream-50 text-cocoa hover:border-bronze-300',
            )}
          >
            {c}
            <span className="ml-2 text-xs opacity-60">{c === 'Todos' ? gallery.length : gallery.filter((g) => g.category === c).length}</span>
          </button>
        ))}
      </div>
      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {items.map((item, i) => (
          <li key={`${filter}-${i}`} data-gallery-item className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-[18px] bg-sand"
              style={{ aspectRatio: String(Math.min(Math.max(item.ratio, 0.75), 1.35)) }}
              aria-label={`Ampliar: ${item.alt}`}
            >
              <Media
                slot={item}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-left text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                <span>
                  <span className="block text-[0.6875rem] uppercase tracking-[0.2em] text-white/75">{item.category}</span>
                  <span className="mt-1 block font-serif text-xl">{item.title}</span>
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-cream text-ink">
                  <Plus />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </>
  )
}
