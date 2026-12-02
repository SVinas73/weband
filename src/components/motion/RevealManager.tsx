'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'
import { whenPageRevealed } from './pageReveal'

/**
 * Animaciones declarativas por atributo (funciona en Server Components):
 *   data-reveal="up" | "fade" | "clip" | "stagger" | "lines" | "scale"
 *   data-delay="0.2"           retraso en segundos
 *   data-parallax="0.12"       desplazamiento suave con el scroll
 */
export function RevealManager() {
  const pathname = usePathname()

  useEffect(() => {
    const reduce = prefersReducedMotion()
    let ctx: gsap.Context | null = null
    let t = 0
    // Si hay una transición de página en curso, se espera a que la cortina se retire.
    const cancel = whenPageRevealed(() => {
      ctx = gsap.context(() => {
        const els = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        els.forEach((el) => {
          if (el.dataset.revealed) return
          const type = el.dataset.reveal
          const delay = Number(el.dataset.delay ?? 0)
          if (reduce) {
            gsap.set(el, { autoAlpha: 1, clearProps: 'transform' })
            return
          }
          const st = { trigger: el, start: 'top 88%', once: true }
          const done = () => {
            el.dataset.revealed = '1'
          }
          switch (type) {
            case 'fade':
              gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, delay, ease: 'power2.out', scrollTrigger: st, onComplete: done })
              break
            case 'scale':
              gsap.fromTo(el, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.4, delay, scrollTrigger: st, onComplete: done })
              break
            case 'clip': {
              const inner = el.querySelector('img, [data-clip-inner]')
              gsap.set(el, { autoAlpha: 1 })
              const tl = gsap.timeline({ delay, scrollTrigger: st, onComplete: done })
              tl.fromTo(el, { clipPath: 'inset(0% 0% 100% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.6, ease: 'expo.inOut' })
              if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.1)
              tl.set(el, { clearProps: 'clipPath' })
              break
            }
            case 'stagger': {
              const kids = Array.from(el.children) as HTMLElement[]
              gsap.set(el, { autoAlpha: 1 })
              gsap.fromTo(kids, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.09, delay, scrollTrigger: st, onComplete: done })
              break
            }
            case 'lines': {
              const lines = el.querySelectorAll('.line-mask > span')
              gsap.set(el, { autoAlpha: 1 })
              gsap.fromTo(
                lines,
                { yPercent: 115, rotate: 2 },
                { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.1, delay, scrollTrigger: st, onComplete: done },
              )
              break
            }
            default:
              gsap.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4, delay, scrollTrigger: st, onComplete: done })
          }
        })

        // Parallax solo en pantallas grandes: en celular las fotos y videos quedan quietos y nítidos.
        if (!reduce && window.matchMedia('(min-width: 768px)').matches) {
          gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
            const amount = Number(el.dataset.parallax || 0.1)
            gsap.fromTo(
              el,
              { yPercent: -amount * 50 },
              {
                yPercent: amount * 50,
                ease: 'none',
                scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            )
          })
        }
      })
      t = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    })

    return () => {
      cancel()
      window.clearTimeout(t)
      ctx?.revert()
    }
  }, [pathname])

  return null
}
