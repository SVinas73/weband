'use client'

import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from './gsap'
import { brand } from '@/content/site'

const COVER = 0.6 // segundos que tarda la cortina en cubrir
const MIN_SHOW = 1.05 // tiempo mínimo con el logo formado
const SAFETY = 9000 // si la página no llega, se retira igual (ms)

type Phase = 'idle' | 'covering' | 'waiting' | 'revealing'

/**
 * Transición entre páginas con el logotipo animado:
 * cortina crema → anillo dorado que se dibuja → emblema de desenfoque a nítido →
 * nombre y rubro → (carga) → la cortina se retira.
 * También se usa como intro breve en la primera visita de la sesión.
 */
export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const root = useRef<HTMLDivElement>(null)
  const phase = useRef<Phase>('idle')
  const startedAt = useRef(0)
  const pendingPath = useRef<string | null>(null)
  const safety = useRef<number | null>(null)

  const q = useCallback((sel: string) => root.current?.querySelectorAll(sel) ?? [], [])

  const setBusy = (busy: boolean) => {
    const html = document.documentElement
    if (busy) html.dataset.pt = 'busy'
    else {
      delete html.dataset.pt
      window.dispatchEvent(new Event('pt:done'))
    }
  }

  /** Arma el logo (anillo, emblema, textos). */
  const buildMark = useCallback(
    (at = 0) => {
      const tl = gsap.timeline({ delay: at })
      tl.set(q('[data-pt="mark"]'), { autoAlpha: 1, y: 0 })
        .fromTo(
          q('[data-pt="ring"]'),
          { strokeDashoffset: 1, rotate: -90 },
          { strokeDashoffset: 0, rotate: 0, duration: 1.15, ease: 'power3.inOut', transformOrigin: '50% 50%' },
          0,
        )
        .fromTo(
          q('[data-pt="emblem"]'),
          { autoAlpha: 0, scale: 0.94, filter: 'blur(8px)' },
          { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'expo.out' },
          0.18,
        )
        .fromTo(q('[data-pt="word"] > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.42)
        .fromTo(q('[data-pt="bar"]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.6)
      return tl
    },
    [q],
  )

  /** Retira la cortina mostrando la página nueva. */
  const reveal = useCallback(() => {
    if (phase.current === 'revealing' || phase.current === 'idle') return
    phase.current = 'revealing'
    if (safety.current) window.clearTimeout(safety.current)
    const el = root.current
    if (!el) return
    const wait = Math.max(0, MIN_SHOW - (performance.now() - startedAt.current) / 1000)
    gsap
      .timeline({ delay: wait })
      .to(q('[data-pt="bar"] span'), { scaleX: 1, duration: 0.3, ease: 'power2.out', overwrite: true })
      .to(q('[data-pt="mark"]'), { autoAlpha: 0, y: -14, duration: 0.45, ease: 'power2.in' }, 0.15)
      .add(() => setBusy(false), 0.5)
      .to(q('[data-pt="panel"]'), { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'expo.inOut' }, 0.35)
      .set(el, { visibility: 'hidden', pointerEvents: 'none' })
      .add(() => {
        phase.current = 'idle'
        document.documentElement.classList.remove('intro')
      })
  }, [q])

  /** Cubre la pantalla y navega. */
  const start = useCallback(
    (href: string, path: string) => {
      const el = root.current
      if (!el || phase.current !== 'idle') return
      phase.current = 'covering'
      pendingPath.current = path
      startedAt.current = performance.now()
      setBusy(true)
      gsap.set(el, { visibility: 'visible', pointerEvents: 'auto' })
      gsap.set(q('[data-pt="mark"]'), { autoAlpha: 0 })
      gsap.fromTo(q('[data-pt="bar"] span'), { scaleX: 0.06 }, { scaleX: 0.85, duration: 2.6, ease: 'power2.out' })
      gsap.fromTo(
        q('[data-pt="panel"]'),
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: COVER,
          ease: 'expo.inOut',
          onComplete: () => {
            phase.current = 'waiting'
            router.push(href)
          },
        },
      )
      buildMark(0.15)
      safety.current = window.setTimeout(reveal, SAFETY)
    },
    [buildMark, q, reveal, router],
  )

  // Intro de la primera visita (la clase la pone el script inline del layout).
  useEffect(() => {
    const html = document.documentElement
    if (!html.classList.contains('intro')) return
    const el = root.current
    if (!el || performance.now() > 3500) {
      html.classList.remove('intro')
      setBusy(false)
      return
    }
    try {
      sessionStorage.setItem('ag-intro', '1')
    } catch {}
    phase.current = 'waiting'
    startedAt.current = performance.now() - 200
    gsap.set(el, { visibility: 'visible', pointerEvents: 'auto' })
    gsap.set(q('[data-pt="panel"]'), { clipPath: 'inset(0% 0% 0% 0%)' })
    gsap.fromTo(q('[data-pt="bar"] span'), { scaleX: 0.06 }, { scaleX: 0.85, duration: 1.4, ease: 'power2.out' })
    buildMark(0.05)
    const t = window.setTimeout(reveal, 450)
    return () => window.clearTimeout(t)
  }, [buildMark, q, reveal])

  // La página nueva ya está renderizada → retirar la cortina.
  useEffect(() => {
    if (phase.current === 'waiting' || phase.current === 'covering') {
      if (pendingPath.current && pathname !== pendingPath.current) return
      const id = requestAnimationFrame(() => reveal())
      return () => cancelAnimationFrame(id)
    }
  }, [pathname, reveal])

  // Intercepta clics en enlaces internos (fase de captura, antes que <Link>).
  useEffect(() => {
    if (prefersReducedMotion()) return
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const raw = a.getAttribute('href')
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) return
      if (url.pathname === window.location.pathname) return // misma página (ancla o filtros)
      e.preventDefault()
      if (phase.current !== 'idle') return // ya hay una transición en curso
      start(url.pathname + url.search + url.hash, url.pathname)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [start])

  return (
    <div ref={root} data-pt-root className="pointer-events-none invisible fixed inset-0 z-[75]" aria-hidden>
      <div data-pt="panel" className="grain absolute inset-0 bg-blush [clip-path:inset(100%_0%_0%_0%)]">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,#f6eee7_0%,#efe3da_55%,#e8d9cd_100%)]" />
      </div>
      <div data-pt="mark" className="invisible absolute inset-0 grid place-items-center opacity-0">
        <div className="flex flex-col items-center">
          <div className="relative size-[clamp(150px,15vw,min(max(210px,14.583vw),432px))]">
            <svg className="absolute -inset-[9%] size-[118%] text-bronze-400" viewBox="0 0 100 100" fill="none">
              <circle
                data-pt="ring"
                cx="50"
                cy="50"
                r="49.4"
                stroke="currentColor"
                strokeWidth="0.35"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
              />
            </svg>
            <Image
              data-pt="emblem"
              src={brand.logo}
              alt=""
              width={240}
              height={240}
              sizes="(min-width: 1440px) 14.6vw, 210px"
              loading="eager"
              className="size-full rounded-full opacity-0 shadow-[0_18px_50px_-24px_rgb(111_79_54/0.6)]"
            />
          </div>
          <p data-pt="word" className="mt-8 overflow-hidden text-center">
            <span className="block font-serif text-[clamp(22px,1.9vw,min(max(28px,1.944vw),56px))] leading-tight text-ink" style={{ fontWeight: 400 }}>
              {brand.name}
            </span>
          </p>
          <p data-pt="word" className="overflow-hidden text-center">
            <span className="block text-[clamp(19.5px,1.7vw,min(max(25px,1.736vw),50px))] font-medium uppercase leading-tight tracking-[0.06em] text-bronze-700">
              {brand.subtitle}
            </span>
          </p>
          <span data-pt="bar" className="mt-7 block h-px w-28 overflow-hidden bg-line opacity-0">
            <span className="block h-full w-full origin-left bg-bronze" />
          </span>
        </div>
      </div>
    </div>
  )
}
