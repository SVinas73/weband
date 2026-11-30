'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Media } from '@/components/ui/Media'
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from '@/components/ui/Icons'
import { Lightbox } from '@/components/ui/Lightbox'
import { gallery } from '@/content/gallery'

export function ResultsSection() {
  const track = useRef<HTMLUListElement>(null)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    el?.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el?.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const first = el.querySelector('li')
    const step = first ? first.getBoundingClientRect().width + 4 : el.clientWidth / 3
    el.scrollBy({ left: dir * step * 1.5, behavior: 'smooth' })
  }

  return (
    <section id="resultados" aria-labelledby="results-title" className="bg-cream pt-[clamp(40px,3.1vw,52px)]">
      <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,27.1%)_minmax(0,1fr)] lg:gap-[clamp(16px,2.1vw,32px)]">
        <div className="lg:pt-[0.5vw]">
          <p className="eyebrow" data-reveal="fade">
            Resultados
          </p>
          <h2 id="results-title" className="h-section mt-[clamp(10px,0.9vw,14px)] text-ink" data-reveal="lines">
            <span className="line-mask">
              <span>Belleza real,</span>
            </span>
            <span className="line-mask">
              <span>resultados reales</span>
            </span>
          </h2>
          <p className="mt-[clamp(12px,1.2vw,18px)] max-w-[30ch] text-[clamp(14px,0.95vw,15.5px)] leading-[1.6] text-cocoa" data-reveal="up">
            Descubrí algunos de nuestros trabajos y la satisfacción de nuestras clientas.
          </p>
          <div className="mt-[clamp(14px,1.4vw,22px)]" data-reveal="up">
            <Link href="/resultados" className="btn btn-outline btn-sm">
              Ver galería <ArrowRight size={14} className="btn-arrow" />
            </Link>
          </div>
        </div>

        <div className="relative" data-reveal="clip">
          <ul
            ref={track}
            className="no-scrollbar flex h-[clamp(220px,14.65vw,300px)] cursor-grab snap-x snap-mandatory gap-[4px] overflow-x-auto overscroll-x-contain rounded-[clamp(8px,0.65vw,12px)] active:cursor-grabbing"
            data-lenis-prevent
            aria-label="Carrusel de resultados"
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse' || !track.current) return
              drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
            }}
            onPointerMove={(e) => {
              if (!drag.current || !track.current) return
              const dx = e.clientX - drag.current.x
              if (Math.abs(dx) > 4) drag.current.moved = true
              track.current.style.scrollSnapType = 'none'
              track.current.scrollLeft = drag.current.left - dx
            }}
            onPointerUp={() => {
              if (track.current) track.current.style.scrollSnapType = ''
              window.setTimeout(() => (drag.current = null), 0)
            }}
            onPointerLeave={() => {
              if (track.current) track.current.style.scrollSnapType = ''
              drag.current = null
            }}
          >
            {gallery.map((item, i) => (
              <li key={i} className="relative h-full shrink-0 snap-start overflow-hidden" style={{ aspectRatio: String(item.ratio) }}>
                <button
                  type="button"
                  className="group absolute inset-0 block size-full overflow-hidden"
                  aria-label={`Ampliar: ${item.alt}`}
                  onClick={() => !drag.current?.moved && setLightbox(i)}
                >
                  <Media
                    slot={item}
                    sizes="(min-width: 1024px) 22vw, 60vw"
                    imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25">
                    <span className="grid size-11 scale-75 place-items-center rounded-full bg-cream/95 text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                      <Plus />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="absolute -bottom-[clamp(8px,0.6vw,10px)] -right-[clamp(4px,0.7vw,10px)] flex gap-[clamp(8px,0.9vw,12px)]">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={atStart}
              className="grid size-[clamp(34px,2.55vw,40px)] place-items-center rounded-full border border-line bg-cream-50 text-ink shadow-soft transition hover:bg-white disabled:opacity-50"
              aria-label="Ver anteriores"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={atEnd}
              className="grid size-[clamp(34px,2.55vw,40px)] place-items-center rounded-full border border-line bg-cream-50 text-ink shadow-soft transition hover:bg-white disabled:opacity-50"
              aria-label="Ver siguientes"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
      {lightbox !== null && <Lightbox items={gallery} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />}
    </section>
  )
}
