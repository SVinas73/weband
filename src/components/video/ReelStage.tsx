'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react'
import { Media } from '@/components/ui/Media'
import { BrandMark } from '@/components/ui/Logo'
import { ArrowRight, Play } from '@/components/ui/Icons'
import { whenPageRevealed } from '@/components/motion/pageReveal'
import { media } from '@/content/media'
import { getService, reelScenes } from '@/content/services'
import { brand } from '@/content/site'
import { cn } from '@/lib/cn'

type Mode = 'hero' | 'full'
type Scene = { kind: 'video' } | { kind: 'photo'; i: number } | { kind: 'end' }
/** Control externo del reel (índice de escenas de la portada). */
export type ReelApi = { go: (i: number) => void }

const PHOTO_MS = { hero: 3800, full: 4200 }
const END_MS = 4800
const FADE = 'transition-[opacity,filter] duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]'
/** Escena visible: sin ningún filtro, para no tocar la nitidez del video ni de las fotos */
const ON = 'opacity-100 filter-none'

/**
 * Reel de marca hecho con los archivos reales (sin re-codificar, sin pérdida):
 * 1) /videoelegible.mp4;
 * 2) fotos de servicios (maqpro, maqnov, pein).
 * En la portada el cuadro tiene la forma del video y nunca es más grande que su
 * resolución, así se ve con su calidad intacta; las fotos se encuadran dentro
 * del mismo cuadro (siempre achicadas, nunca agrandadas).
 * En el modal, el video se acompaña con una copia desenfocada que llena el cuadro.
 * 3) en modo "full": cierre con el logotipo.
 * mode="hero": fondo de la portada (sin textos grandes, en loop, se pausa fuera de pantalla).
 * mode="full": modal "Ver video" con textos y controles.
 */
/**
 * `sizes` de una foto dentro del cuadro de la portada (forma del video, alto
 * máx. 848 px; 68vw de ancho en celular y 50vw en tablet chica). Una foto más
 * ancha que el cuadro se recorta a los costados, así que se pide al ancho que
 * realmente ocupa: alto del cuadro × proporción de la foto.
 */
function heroPhotoSizes(photoRatio: number) {
  const frame = media.reelVideo.width / media.reelVideo.height
  const k = Math.max(photoRatio, frame) / frame
  const at = (frameWidth: number) => Math.ceil(frameWidth * k)
  return `(min-width: 768px) ${at(media.reelVideo.width)}px, (min-width: 640px) ${at(50)}vw, ${at(68)}vw`
}

export function ReelStage({
  mode,
  className,
  api,
  onSceneChange,
  onProgress,
}: {
  mode: Mode
  className?: string
  api?: Ref<ReelApi>
  /** Se llama cuando cambia la escena activa */
  onSceneChange?: (index: number) => void
  /** Progreso de la escena activa (0–1), en cada cuadro de animación */
  onProgress?: (index: number, progress: number) => void
}) {
  const scenes: Scene[] = [
    { kind: 'video' },
    ...reelScenes.map((_, i) => ({ kind: 'photo' as const, i })),
    ...(mode === 'full' ? [{ kind: 'end' as const }] : []),
  ]
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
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

  useImperativeHandle(api, () => ({ go }), [go])

  useEffect(() => {
    onSceneChange?.(index)
  }, [index, onSceneChange])

  // Arranque: en la portada espera a que termine la transición/entrada; respeta "reducir movimiento".
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce && mode === 'hero') return
    let t = 0
    const cancel = whenPageRevealed(() => {
      t = window.setTimeout(() => setPlaying(true), mode === 'hero' ? 900 : 150)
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

  // Bucle principal: avance de escenas, progreso y fondo desenfocado en vivo.
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const ctx = canvas.current?.getContext('2d', { alpha: false })
    const tick = (now: number) => {
      const dt = now - last
      last = now
      const v = video.current
      const active = playing && visible.current && !document.hidden
      if (v && ctx && v.readyState >= 2 && (scene.kind === 'video' || elapsed.current === 0)) {
        ctx.drawImage(v, 0, 0, ctx.canvas.width, ctx.canvas.height)
      }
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
      onProgress?.(index, p)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [index, playing, scene.kind, mode, go, onProgress])

  const fullSizes = '(orientation: portrait) 165vw, 94vw'
  const v = media.reelVideo

  return (
    <div
      ref={root}
      className={cn('absolute inset-0 overflow-hidden', mode === 'full' && 'bg-blush', className)}
      aria-hidden={mode === 'hero' ? true : undefined}
      role={mode === 'full' ? 'region' : undefined}
      aria-label={mode === 'full' ? 'Video de presentación' : undefined}
    >
      {/* ── Escena 1: video ─────────────────────────────── */}
      <div className={cn('absolute inset-0', FADE, scene.kind === 'video' ? ON : 'opacity-0 blur-[6px]')}>
        {mode === 'full' && (
          <>
            <Image src={v.poster} alt="" aria-hidden fill sizes="96px" className="media-fit-backdrop" />
            <canvas ref={canvas} width={48} height={85} className="media-fit-backdrop" />
            <div className="absolute inset-0 bg-cream/40" aria-hidden />
          </>
        )}
        <div
          className={cn(mode === 'hero' ? 'absolute inset-0' : 'media-fit landscape:justify-end landscape:pr-[9%]')}
          style={mode === 'full' ? ({ '--mw': `${v.width}px`, '--mh': `${v.height}px` } as CSSProperties) : undefined}
        >
          <div className={mode === 'hero' ? 'absolute inset-0' : 'media-fit-fg'}>
            <video
              ref={video}
              className="absolute inset-0 size-full object-cover"
              src={v.src}
              poster={v.poster}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
            />
          </div>
        </div>
        {mode === 'full' && (
          <div className="pointer-events-none absolute inset-0 flex items-end bg-[linear-gradient(0deg,rgb(250_245_239/0.92)_0%,rgb(250_245_239/0.5)_32%,transparent_60%)] p-[6%] pb-24 landscape:items-center landscape:pb-[6%] landscape:bg-[linear-gradient(90deg,rgb(250_245_239/0.9)_0%,rgb(250_245_239/0.55)_38%,transparent_62%)] landscape:px-[7%]">
            <div className={cn(FADE, scene.kind === 'video' ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
              <p className="eyebrow">Maquillaje y peinados para eventos</p>
              <p className="mt-3 font-serif text-[clamp(38px,6.2vw,96px)] font-[320] leading-[0.92] tracking-[-0.03em] text-ink landscape:text-[clamp(34px,4.6vw,92px)]">
                Tu belleza,
                <br />
                nuestro arte
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ── Escenas 2–4: fotos de servicios ──────────────── */}
      {reelScenes.map((s, i) => {
        const service = getService(s.slug)
        const on = scene.kind === 'photo' && scene.i === i
        return (
          <div key={s.slug} className={cn('absolute inset-0', FADE, on ? ON : 'opacity-0 blur-[6px]')}>
            {mode === 'hero' ? (
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                fill
                sizes={heroPhotoSizes(s.photo.width / s.photo.height)}
                quality={90}
                className="object-cover"
                style={{ objectPosition: s.heroPosition }}
              />
            ) : (
              <Media slot={s.photo} sizes={fullSizes} quality={90} />
            )}
            {mode === 'hero' ? (
              <p className="absolute bottom-[7%] right-[6%] flex items-center gap-3 whitespace-nowrap rounded-full bg-cream/80 px-4 py-2 text-[0.8125rem] text-ink shadow-soft backdrop-blur-md max-md:bottom-[30%] max-md:left-1/2 max-md:right-auto max-md:-translate-x-1/2 xl:hidden">
                <span className="text-[0.6875rem] tracking-[0.2em] text-taupe">0{i + 1}</span>
                {service?.name}
              </p>
            ) : (
              <div className="pointer-events-none absolute inset-0 flex items-end bg-[linear-gradient(0deg,rgb(30_20_14/0.78)_0%,rgb(30_20_14/0.25)_38%,transparent_62%)] p-[6%] pb-[clamp(64px,9%,110px)] text-white">
                <div className={cn(FADE, on ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}>
                  <p className="text-[0.75rem] uppercase tracking-[0.28em] text-white/75">0{i + 1} — Servicios</p>
                  <p className="mt-2 font-serif text-[clamp(32px,4.4vw,76px)] font-[320] leading-none tracking-[-0.02em]">{service?.name}</p>
                  <p className="mt-2 text-[clamp(15px,1.4vw,22px)] text-white/85">{service?.tagline}</p>
                </div>
              </div>
            )}
          </div>
        )
      })}

      {/* ── Cierre (solo modal) ─────────────────────────── */}
      {mode === 'full' && (
        <div
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(80%_80%_at_50%_45%,#fbf7f2_0%,#f3e9e1_60%,#ead9cc_100%)] text-center',
            FADE,
            scene.kind === 'end' ? ON : 'pointer-events-none opacity-0 blur-[6px]',
          )}
        >
          <BrandMark px={240} className="size-[clamp(120px,16vw,220px)] shadow-[0_24px_60px_-30px_rgb(111_79_54/0.7)]" />
          <div>
            <p className="font-serif text-[clamp(26px,2.6vw,44px)] leading-tight text-ink">{brand.name}</p>
            <p className="text-[clamp(22px,2.3vw,40px)] font-medium uppercase leading-tight tracking-[0.06em] text-bronze-700">{brand.subtitle}</p>
          </div>
          <Link href="/reservar" className="btn btn-primary mt-2">
            Reservá tu cita <ArrowRight size={15} className="btn-arrow" />
          </Link>
        </div>
      )}

      {/* ── Controles (solo modal) ──────────────────────── */}
      {mode === 'full' && (
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-ink/45 to-transparent px-[4%] pb-4 pt-10">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-cream/90 text-ink backdrop-blur transition hover:bg-white"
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
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/40 transition-[height] group-hover:h-[5px]">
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
            className="grid size-11 shrink-0 place-items-center rounded-full bg-cream/90 text-ink backdrop-blur transition hover:bg-white"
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
