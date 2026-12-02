'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BrandMark } from '@/components/ui/Logo'
import { ArrowRight, Play } from '@/components/ui/Icons'
import { whenPageRevealed } from '@/components/motion/pageReveal'
import { media } from '@/content/media'
import { getService, reelScenes } from '@/content/services'
import { brand } from '@/content/site'
import { cn } from '@/lib/cn'

type Mode = 'hero' | 'full'
type Scene = { kind: 'video' } | { kind: 'photo'; i: number } | { kind: 'end' }

const PHOTO_MS = { hero: 3800, full: 4200 }
const END_MS = 4800
/** Fundido entre escenas: solo opacidad (sin desenfoque ni filtros). */
const FADE = 'transition-opacity duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]'

/** Proporción del video (ancho / alto). */
const VIDEO_RATIO = media.reelVideo.width / media.reelVideo.height

/**
 * `sizes` de cada foto según el espacio que ocupa (object-fit: cover):
 * - portada, escritorio: 62vw de ancho × hasta 848 px de alto;
 * - portada, celular: todo el ancho × 110vw de alto;
 * - modal: cuadro con la forma del video, de alto min(92vh, 166vw).
 */
function photoSizes(mode: Mode, ratio: number) {
  if (mode === 'hero') {
    return `(min-width: 768px) max(62vw, ${Math.ceil(848 * ratio)}px), ${Math.ceil(Math.max(100, 110 * ratio))}vw`
  }
  const k = Math.max(ratio, VIDEO_RATIO)
  return `min(${Math.ceil(92 * k)}vh, ${Math.ceil((94 / VIDEO_RATIO) * k)}vw)`
}

/**
 * Reel de marca: el video y después las fotos de servicios (Maquillaje
 * Profesional, Maquillaje para Novias, Peinados Elegantes).
 * - mode="hero": fondo de la portada, en loop y sin sonido; se pausa fuera de pantalla.
 * - mode="full": modal "Ver video", en un cuadro con la forma del video, con
 *   sonido, controles y cierre con el logotipo.
 * El video y las fotos se muestran tal cual: sin desenfoques, sin filtros y sin
 * capas encima del video. Se usan versiones HD (ver `media.reelVideo`).
 */
export function ReelStage({ mode, className }: { mode: Mode; className?: string }) {
  const scenes: Scene[] = [
    { kind: 'video' },
    ...reelScenes.map((_, i) => ({ kind: 'photo' as const, i })),
    ...(mode === 'full' ? [{ kind: 'end' as const }] : []),
  ]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const video = useRef<HTMLVideoElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLSpanElement | null)[]>([])
  const elapsed = useRef(0)
  const visible = useRef(true)
  const scene = scenes[index]

  const go = useCallback(
    (i: number) => {
      elapsed.current = 0
      setIndex((i + scenes.length) % scenes.length)
    },
    [scenes.length],
  )

  // Arranque: en la portada espera a que termine la transición/entrada; respeta "reducir movimiento".
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce && mode === 'hero') return
    let t = 0
    const cancel = whenPageRevealed(() => {
      t = window.setTimeout(() => setPlaying(true), mode === 'hero' ? 700 : 150)
    })
    return () => {
      cancel()
      window.clearTimeout(t)
    }
  }, [mode])

  // En la portada: pausar cuando no se ve o la pestaña está oculta.
  useEffect(() => {
    if (mode !== 'hero' || !root.current) return
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.05 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [mode])

  // Video: reproducir desde el inicio cuando su escena está activa.
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (scene.kind === 'video' && playing) {
      if (v.ended || v.currentTime > v.duration - 0.2) v.currentTime = 0
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [scene.kind, playing, index])

  useEffect(() => {
    if (video.current) video.current.muted = muted
  }, [muted])

  // Cuando la escena del video vuelve, empieza desde cero.
  useEffect(() => {
    if (scene.kind === 'video' && video.current) video.current.currentTime = 0
  }, [index, scene.kind])

  // Bucle principal: avance de escenas y progreso.
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = now - last
      last = now
      const v = video.current
      const active = playing && visible.current && !document.hidden
      let p = 0
      if (scene.kind === 'video') {
        if (v) {
          if (!active && !v.paused) v.pause()
          if (active && v.paused && !v.ended) v.play().catch(() => {})
          p = v.duration ? v.currentTime / v.duration : 0
          if (v.ended) go(index + 1)
        }
      } else {
        if (active) elapsed.current += dt
        const dur = scene.kind === 'end' ? END_MS : PHOTO_MS[mode]
        p = Math.min(1, elapsed.current / dur)
        if (p >= 1) go(index + 1)
      }
      bars.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${i < index ? 1 : i === index ? p : 0})`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [index, playing, scene.kind, mode, go])

  const v = media.reelVideo
  const hero = mode === 'hero'

  return (
    <div
      ref={root}
      className={cn('absolute inset-0 overflow-hidden', !hero && 'bg-ink', className)}
      aria-hidden={hero ? true : undefined}
      role={hero ? undefined : 'region'}
      aria-label={hero ? undefined : 'Video de presentación'}
    >
      {/* ── Escena 1: el video, tal cual ─────────────────── */}
      <div className={cn('absolute inset-0', FADE, scene.kind === 'video' ? 'opacity-100' : 'opacity-0')}>
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover"
          style={hero ? { objectPosition: v.heroPosition } : undefined}
          poster={v.poster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        >
          {/* Cada pantalla carga su versión: celular (900 px), PC (1200 px) o PC Retina / muy grande (1920 px) */}
          <source src={v.srcMobile} type="video/mp4" media="(max-width: 767px)" />
          <source
            src={v.srcUHD}
            type="video/mp4"
            media="(min-width: 1000px) and (min-resolution: 2dppx), (min-width: 1300px) and (min-resolution: 1.5dppx), (min-width: 1940px)"
          />
          <source src={v.src} type="video/mp4" />
        </video>
      </div>

      {/* ── Escenas 2–4: fotos de servicios ──────────────── */}
      {reelScenes.map((s, i) => {
        const service = getService(s.slug)
        const on = scene.kind === 'photo' && scene.i === i
        return (
          <div key={s.slug} className={cn('absolute inset-0', FADE, on ? 'opacity-100' : 'opacity-0')}>
            <Image
              src={s.photo.src}
              alt={s.photo.alt}
              fill
              sizes={photoSizes(mode, s.photo.width / s.photo.height)}
              quality={90}
              className="object-cover"
              style={{ objectPosition: hero ? s.photo.position : s.portraitPosition }}
            />
            {hero ? (
              <p className="absolute bottom-[7%] right-[4.5%] flex items-center gap-3 whitespace-nowrap rounded-full bg-cream/85 px-4 py-2 text-[0.8125rem] text-ink shadow-soft max-md:bottom-[24%]">
                <span className="text-[0.6875rem] tracking-[0.2em] text-taupe">0{i + 1}</span>
                {service?.name}
              </p>
            ) : (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgb(30_20_14/0.72)_0%,rgb(30_20_14/0.2)_60%,transparent_100%)] px-[7%] pb-[clamp(72px,12%,120px)] pt-24 text-white">
                <div className={cn(FADE, on ? 'opacity-100' : 'opacity-0')}>
                  <p className="text-[0.75rem] uppercase tracking-[0.28em] text-white/80">0{i + 1} — Servicios</p>
                  <p className="mt-2 font-serif text-[clamp(28px,3.4vh,44px)] font-[320] leading-none tracking-[-0.02em]">{service?.name}</p>
                  <p className="mt-2 text-[clamp(14px,1.8vh,18px)] text-white/85">{service?.tagline}</p>
                </div>
              </div>
            )}
          </div>
        )
      })}

      {/* ── Cierre (solo modal) ─────────────────────────── */}
      {!hero && (
        <div
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(80%_80%_at_50%_45%,#fbf7f2_0%,#f3e9e1_60%,#ead9cc_100%)] px-6 text-center',
            FADE,
            scene.kind === 'end' ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <BrandMark px={240} className="size-[clamp(110px,22vh,200px)] shadow-[0_24px_60px_-30px_rgb(111_79_54/0.7)]" />
          <div>
            <p className="font-serif text-[clamp(24px,3.4vh,40px)] leading-tight text-ink">{brand.name}</p>
            <p className="text-[clamp(16px,2.4vh,26px)] font-medium uppercase leading-tight tracking-[0.06em] text-bronze-700">{brand.subtitle}</p>
          </div>
          <Link href="/reservar" className="btn btn-primary mt-2">
            Reservá tu cita <ArrowRight size={15} className="btn-arrow" />
          </Link>
        </div>
      )}

      {/* ── Controles (solo modal) ──────────────────────── */}
      {!hero && (
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 pb-4 pt-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-ink shadow-soft transition hover:bg-white"
            aria-label={playing ? 'Pausar' : 'Reproducir'}
          >
            {playing ? (
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
                <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
              </svg>
            ) : (
              <Play size={14} className="translate-x-[1px]" />
            )}
          </button>
          <div className="flex flex-1 gap-1.5" role="group" aria-label="Escenas">
            {scenes.map((sc, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                className="group relative h-6 flex-1"
                aria-label={
                  sc.kind === 'video'
                    ? 'Ir a la presentación'
                    : sc.kind === 'end'
                      ? 'Ir al cierre'
                      : `Ir a ${getService(reelScenes[(sc as { i: number }).i].slug)?.name}`
                }
                aria-current={i === index ? 'step' : undefined}
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/45 shadow-[0_0_0_0.5px_rgb(0_0_0/0.15)] transition-[height] group-hover:h-[5px]">
                  <span
                    ref={(el) => {
                      bars.current[i] = el
                    }}
                    className="block h-full origin-left scale-x-0 bg-white"
                  />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-ink shadow-soft transition hover:bg-white"
            aria-label={muted ? 'Activar sonido' : 'Silenciar'}
            aria-pressed={!muted}
          >
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M3.5 8v4h3l4 3.5v-11l-4 3.5h-3Z" />
              {muted ? <path d="m13.5 8 4 4m0-4-4 4" /> : <path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9" />}
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
