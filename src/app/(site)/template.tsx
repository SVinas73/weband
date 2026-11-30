'use client'

import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/components/motion/gsap'

let firstLoad = true

/** Transición entre páginas: una cortina crema que se retira al entrar. */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = curtain.current
    if (!el) return
    if (firstLoad || prefersReducedMotion()) {
      firstLoad = false
      gsap.set(el, { display: 'none' })
      return
    }
    const line = el.querySelector('span')
    gsap
      .timeline()
      .set(el, { display: 'block', clipPath: 'inset(0% 0% 0% 0%)' })
      .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power3.inOut' })
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, 0.35)
      .set(el, { display: 'none' })
  })

  return (
    <>
      {children}
      <div ref={curtain} className="pointer-events-none fixed inset-0 z-[70] bg-blush" aria-hidden>
        <span className="absolute left-1/2 top-1/2 h-px w-40 -translate-x-1/2 origin-left bg-bronze-400" />
      </div>
    </>
  )
}
