'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Media } from '@/components/ui/Media'
import { Stars } from '@/components/ui/Stars'
import { ChevronLeft, ChevronRight } from '@/components/ui/Icons'
import { media } from '@/content/media'
import type { Testimonial } from '@/content/testimonials'
import { gsap } from '@/components/motion/gsap'

export function TestimonialsCard({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0)
  const quoteRef = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const t = items[i]

  const go = useCallback(
    (dir: 1 | -1) => {
      const el = quoteRef.current
      const nextIndex = (i + dir + items.length) % items.length
      if (!el) return setI(nextIndex)
      gsap.to(el, {
        autoAlpha: 0,
        x: -16 * dir,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          setI(nextIndex)
          gsap.fromTo(el, { autoAlpha: 0, x: 16 * dir }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out' })
        },
      })
    },
    [i, items.length],
  )

  useEffect(() => {
    const id = window.setInterval(() => !paused.current && go(1), 7000)
    return () => window.clearInterval(id)
  }, [go])

  if (!t) return null

  return (
    <article
      aria-labelledby="testimonials-title"
      className="relative isolate flex min-h-[max(260px,16.8vw)] overflow-hidden rounded-[clamp(12px,0.9vw,14px)] bg-ivory"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      data-reveal="up"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-[62%] max-sm:w-full max-sm:opacity-30">
        <Media slot={media.testimonials} sizes="(min-width: 1024px) 30vw, 60vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#faf5ef_0%,rgb(250_245_239/0.55)_22%,rgb(250_245_239/0)_48%)]" aria-hidden />
      </div>

      <div className="flex w-full max-w-[52%] flex-col py-[clamp(16px,1.25vw,22px)] pr-4 max-sm:max-w-none max-sm:px-5 sm:pl-[clamp(0px,0vw,0px)]">
        <p className="eyebrow">Opiniones</p>
        <h2
          id="testimonials-title"
          className="mt-[clamp(8px,0.8vw,12px)] font-serif text-[clamp(28px,2.4vw,38px)] font-[330] leading-[1.06] tracking-[-0.02em] text-ink"
        >
          Lo que dicen
          <br />
          nuestras clientas
        </h2>
        <Stars className="mt-[clamp(12px,1.3vw,20px)]" size={15} value={t.rating} />

        <div ref={quoteRef} className="relative mt-[clamp(10px,0.9vw,14px)]" aria-live="polite">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-1 -top-[0.42em] -z-10 select-none font-serif text-[clamp(96px,8vw,140px)] leading-none text-bronze-300/30"
          >
            “
          </span>
          <blockquote className="line-clamp-3 text-[clamp(13px,0.86vw,14px)] leading-[1.6] text-cocoa">“{t.text}”</blockquote>
          <p className="mt-[clamp(10px,1.1vw,16px)] text-[clamp(12.5px,0.84vw,13.5px)] font-medium text-ink">— {t.name}</p>
        </div>
      </div>

      <div className="absolute bottom-[clamp(12px,1vw,18px)] left-[calc(52%+clamp(14px,1.6vw,26px))] flex gap-[clamp(8px,0.9vw,12px)] max-sm:left-auto max-sm:right-5">
        <button
          type="button"
          onClick={() => go(-1)}
          className="grid size-[clamp(34px,2.55vw,40px)] place-items-center rounded-full border border-line bg-cream-50/95 text-ink shadow-soft transition hover:bg-white"
          aria-label="Opinión anterior"
        >
          <ChevronLeft size={15} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="grid size-[clamp(34px,2.55vw,40px)] place-items-center rounded-full border border-line bg-cream-50/95 text-ink shadow-soft transition hover:bg-white"
          aria-label="Opinión siguiente"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </article>
  )
}
