'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/** Scroll suave (Lenis) sincronizado con GSAP ScrollTrigger. */
export function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  // Al cambiar de ruta: volver arriba (o al ancla) sin animación.
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        window.__lenis?.scrollTo(el as HTMLElement, { immediate: true, offset: -90 })
        return
      }
    }
    window.__lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}

export function scrollToTarget(target: string | HTMLElement | number) {
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -90, duration: 1.4 })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: 'smooth' })
  }
}
