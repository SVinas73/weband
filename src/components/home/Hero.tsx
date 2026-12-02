'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import { ReelStage, type ReelApi } from '@/components/video/ReelStage'
import { Stars } from '@/components/ui/Stars'
import { ArrowRight, Play } from '@/components/ui/Icons'
import { Magnetic } from '@/components/motion/Magnetic'
import { gsap, useGSAP, prefersReducedMotion } from '@/components/motion/gsap'
import { whenPageRevealed } from '@/components/motion/pageReveal'
import { media } from '@/content/media'
import { site } from '@/content/site'
import { getService, reelScenes } from '@/content/services'
import { cn } from '@/lib/cn'

/** Índice del reel: el video y después cada servicio */
const CHAPTERS = ['Presentación', ...reelScenes.map((s) => getService(s.slug)?.name ?? '')]

const VideoModal = dynamic(() => import('@/components/video/VideoModal'), { ssr: false })

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [videoOpen, setVideoOpen] = useState(false)
  const [scene, setScene] = useState(0)
  const reel = useRef<ReelApi>(null)
  const bars = useRef<(HTMLSpanElement | null)[]>([])
  const onProgress = useCallback((index: number, p: number) => {
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${i < index ? 1 : i === index ? p : 0})`
    })
  }, [])

  useGSAP(
    (_ctx, contextSafe) => {
      const q = gsap.utils.selector(root)
      if (prefersReducedMotion()) {
        gsap.set(q('[data-hero]'), { autoAlpha: 1 })
        return
      }
      // La entrada espera a que termine la transición con el logo (si la hay).
      const play = contextSafe!(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
        tl.fromTo(
          q('[data-hero="image"]'),
          { clipPath: 'inset(0% 0% 0% 100%)', autoAlpha: 1 },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.9, ease: 'expo.inOut' },
        )
          .fromTo(q('[data-hero="eyebrow"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.55)
          .set(q('[data-hero="title"]'), { autoAlpha: 1 }, 0.6)
          .fromTo(q('[data-hero="title"] .line-mask > span'), { yPercent: 118, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: 1.6, stagger: 0.13 }, 0.6)
          .fromTo(q('[data-hero="lead"]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.3 }, 1.0)
          .fromTo(q('[data-hero="cta"] > *'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.12)
          .set(q('[data-hero="cta"]'), { autoAlpha: 1 }, 1.12)
          .fromTo(q('[data-hero="proof"]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 1.3)
          .fromTo(q('[data-hero="avatar"]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.07, ease: 'back.out(1.8)' }, 1.35)
          .fromTo(q('[data-hero="video"]'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 1.4 }, 1.4)
          .fromTo(q('[data-hero="index"] > li'), { autoAlpha: 0, x: 18 }, { autoAlpha: 1, x: 0, duration: 1.2, stagger: 0.08 }, 1.25)
          .set(q('[data-hero="index"]'), { autoAlpha: 1 }, 1.25)

        // Parallax suave al hacer scroll (solo desplaza; nunca agranda el video ni las fotos)
        gsap.to(q('[data-hero="content"]'), {
          yPercent: -10,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      return whenPageRevealed(play)
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="hero grain relative isolate overflow-hidden bg-blush max-md:pt-[var(--header-h)] md:flex md:min-h-[var(--hero-h)] md:flex-col md:justify-center"
    >
      {/* Fondo cálido */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_20%_40%,#f3e9e1_0%,#efe3da_45%,#e8d9cd_100%)]" aria-hidden />

      {/* Reel principal: el cuadro tiene la forma y el tamaño del video, así se ve con su calidad intacta */}
      <div className="md:absolute md:inset-y-0 md:right-0 md:flex md:items-center">
        {/* Índice del reel (pantallas anchas): muestra qué se ve y permite saltar de escena */}
        <ol
          data-hero="index"
          aria-label="Escenas del video de portada"
          className="invisible relative z-10 mr-[max(1.4vw,calc(16px+(100vw-1440px)*0.2))] hidden w-[clamp(200px,15.5vw,440px)] flex-col gap-[clamp(14px,1.35vw,38px)] xl:flex"
        >
          {CHAPTERS.map((name, i) => (
            <li key={name}>
              <button
                type="button"
                onClick={() => reel.current?.go(i)}
                aria-current={scene === i ? 'step' : undefined}
                className={cn(
                  'group block w-full text-left transition-colors duration-700 ease-[var(--ease-luxe)]',
                  scene === i ? 'text-ink' : 'text-taupe hover:text-cocoa',
                )}
              >
                <span className="flex items-baseline gap-[0.9em] text-[clamp(14px,1.04vw,30px)] leading-tight">
                  <span className="text-[0.72em] tracking-[0.2em] tabular-nums">0{i + 1}</span>
                  {name}
                </span>
                <span className="mt-[0.7em] block h-[2px] overflow-hidden rounded-full bg-ink/10" aria-hidden>
                  <span
                    ref={(el) => {
                      bars.current[i] = el
                    }}
                    className="block h-full origin-left scale-x-0 bg-bronze"
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div data-hero="image" className="hero-frame invisible -z-10">
          <ReelStage mode="hero" api={reel} onSceneChange={setScene} onProgress={onProgress} />
        </div>
      </div>

      {/* Contenido */}
      <div className="container-x relative max-md:-mt-[22%] md:pb-[2.4vw] md:pt-[calc(var(--header-h)+max(16px,1.6vw))]">
        <div data-hero="content" className="max-w-[min(min(max(640px,44.444vw),1280px),48vw)] max-md:max-w-none">
          <p data-hero="eyebrow" className="eyebrow invisible">
            Maquillaje y peinados para eventos
          </p>
          <h1 id="hero-title" data-hero="title" className="h-hero invisible mt-[clamp(16px,2.2vw,min(max(34px,2.361vw),68px))] text-ink">
            <span className="line-mask">
              <span>Tu belleza,</span>
            </span>
            <span className="line-mask">
              <span>nuestro arte</span>
            </span>
          </h1>
          <p
            data-hero="lead"
            className="text-lead invisible mt-[clamp(16px,2.2vw,min(max(34px,2.361vw),68px))] max-w-[min(1210px,42vw)] text-cocoa max-md:max-w-none"
          >
            Realzá tu belleza en los momentos más importantes <br className="max-lg:hidden" />
            con un servicio profesional, personalizado y de excelencia.
          </p>

          <div
            data-hero="cta"
            className="invisible mt-[clamp(20px,2.2vw,min(max(34px,2.361vw),68px))] flex flex-wrap items-center gap-[clamp(12px,1.75vw,min(max(24px,1.667vw),50px))]"
          >
            <Magnetic>
              <Link href="/reservar" className="btn btn-primary min-w-[clamp(160px,14.5vw,min(max(212px,14.722vw),424px))]">
                Reservar mi cita <ArrowRight size={15} className="btn-arrow" />
              </Link>
            </Magnetic>
            <Link href="/servicios" className="btn btn-outline min-w-[clamp(148px,13.1vw,min(max(190px,13.194vw),380px))]">
              Conocer servicios
            </Link>
          </div>

          <div data-hero="proof" className="invisible mt-[clamp(24px,3vw,min(max(46px,3.194vw),92px))] flex items-center gap-4 pb-10 md:pb-0">
            <div className="flex -space-x-[clamp(7px,0.8vw,min(max(11px,0.764vw),23px))]">
              {media.heroClients.map((c, i) => (
                <span
                  key={i}
                  data-hero="avatar"
                  className="relative size-[clamp(32px,3.15vw,min(max(44px,3.056vw),91px))] overflow-hidden rounded-full ring-2 ring-blush"
                >
                  {c.src ? (
                    <Image src={c.src} alt="" fill sizes="(min-width: 1440px) 3.1vw, 48px" className="object-cover" />
                  ) : (
                    <span className="absolute inset-0 bg-bronze-300" />
                  )}
                </span>
              ))}
            </div>
            <div>
              <p className="text-[clamp(12px,0.92vw,min(max(14px,0.972vw),28px))] font-medium text-ink">{site.stats.happyClients} clientas felices</p>
              <Stars className="mt-1" size={13} />
            </div>
          </div>
        </div>
      </div>

      {/* Ver video */}
      <button
        type="button"
        data-hero="video"
        onClick={() => setVideoOpen(true)}
        className="group invisible absolute right-[4.5%] top-[64%] hidden flex-col items-center gap-2 text-ink md:flex"
        aria-label="Ver video de presentación"
      >
        <span className="relative grid size-[clamp(46px,3.75vw,min(max(58px,4.028vw),116px))] place-items-center rounded-full border border-white/70 bg-cream/85 shadow-soft backdrop-blur-md transition-[background-color,border-color,transform] duration-700 ease-[var(--ease-luxe)] group-hover:scale-110 group-hover:bg-white">
          <span className="pulse-ring absolute inset-0 rounded-full border border-white/70" aria-hidden />
          <Play size={16} className="translate-x-[1px]" />
        </span>
        <span className="rounded-full bg-cream/85 px-3 py-1 shadow-soft backdrop-blur-md text-[clamp(12px,0.93vw,min(max(14px,0.972vw),28px))] text-ink">
          Ver video
        </span>
      </button>

      {/* Ver video (móvil) */}
      <div className="container-x -mt-4 pb-8 md:hidden">
        <button type="button" onClick={() => setVideoOpen(true)} className="inline-flex items-center gap-3 text-sm text-cocoa">
          <span className="grid size-10 place-items-center rounded-full border border-ink/60">
            <Play size={13} />
          </span>
          Ver video
        </button>
      </div>

      {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
    </section>
  )
}
