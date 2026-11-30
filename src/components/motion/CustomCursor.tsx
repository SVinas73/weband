'use client'

import { useEffect, useRef } from 'react'
import { gsap } from './gsap'

/**
 * Cursor de autor: punto + anillo con inercia. Crece sobre enlaces y botones
 * y muestra "Ver" sobre imágenes ampliables. Solo con mouse y sin
 * `prefers-reduced-motion`; en pantallas táctiles no se monta.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce || !dot.current || !ring.current) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const d = dot.current
    const r = ring.current
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.55, ease: 'power3' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.55, ease: 'power3' })
    let state = ''

    const setState = (s: string) => {
      if (s === state) return
      state = s
      const big = s === 'view'
      const hover = s === 'hover'
      gsap.to(r, {
        width: big ? 92 : hover ? 58 : 34,
        height: big ? 92 : hover ? 58 : 34,
        backgroundColor: big ? 'rgba(42,30,23,0.82)' : hover ? 'rgba(160,120,85,0.12)' : 'rgba(160,120,85,0)',
        borderColor: big ? 'rgba(42,30,23,0)' : 'rgba(160,120,85,0.55)',
        duration: 0.5,
        ease: 'expo.out',
      })
      gsap.to(d, { scale: big || hover ? 0 : 1, duration: 0.3 })
      gsap.to(label.current, { autoAlpha: big ? 1 : 0, duration: 0.3 })
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      gsap.to([d, r], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const t = e.target as HTMLElement | null
      if (!t) return
      if (t.closest('input, textarea, select')) return setState('field')
      if (t.closest('[data-cursor="view"], [aria-label^="Ampliar"]')) return setState('view')
      if (t.closest('a, button, [role="button"], label, summary')) return setState('hover')
      setState('')
    }
    const leave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.3 })
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 })
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: 'expo.out' })

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[90] grid size-[34px] place-items-center rounded-full border border-bronze/55 opacity-0"
        aria-hidden
      >
        <span ref={label} className="text-[11px] font-medium uppercase tracking-[0.2em] text-cream opacity-0">
          Ver
        </span>
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[90] size-[6px] rounded-full bg-bronze-700 opacity-0" aria-hidden />
    </>
  )
}
