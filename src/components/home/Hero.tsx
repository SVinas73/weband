'use client'

import Link from 'next/link'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { Media } from '@/components/ui/Media'
import { Stars } from '@/components/ui/Stars'
import { ArrowRight, Play } from '@/components/ui/Icons'
import { Magnetic } from '@/components/motion/Magnetic'
import { gsap, useGSAP, prefersReducedMotion } from '@/components/motion/gsap'
import { whenPageRevealed } from '@/components/motion/pageReveal'
import { media } from '@/content/media'
import { site } from '@/content/site'

const VideoModal = dynamic(() => import('@/components/video/VideoModal'), { ssr: false })

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [videoOpen, setVideoOpen] = useState(false)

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
          .fromTo(q('[data-hero="image"] img'), { scale: 1.22 }, { scale: 1, duration: 2.6 }, 0.15)
          .fromTo(q('[data-hero="eyebrow"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.55)
          .set(q('[data-hero="title"]'), { autoAlpha: 1 }, 0.6)
          .fromTo(q('[data-hero="title"] .line-mask > span'), { yPercent: 118, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: 1.6, stagger: 0.13 }, 0.6)
          .fromTo(q('[data-hero="lead"]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.3 }, 1.0)
          .fromTo(q('[data-hero="cta"] > *'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 }, 1.12)
          .set(q('[data-hero="cta"]'), { autoAlpha: 1 }, 1.12)
          .fromTo(q('[data-hero="proof"]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 1.3)
          .fromTo(q('[data-hero="avatar"]'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, stagger: 0.07, ease: 'back.out(1.8)' }, 1.35)
          .fromTo(q('[data-hero="video"]'), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 1.4 }, 1.4)
          .fromTo(q('[data-hero="arc"] circle'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3, ease: 'power3.inOut' }, 0.9)

        // Respiro muy lento de la foto (después de la entrada)
        tl.to(q('[data-hero="image"] img'), { scale: 1.045, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '>')

        // Parallax suave al hacer scroll
        gsap.to(q('[data-hero="image"] img'), {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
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
      className="grain relative isolate overflow-hidden bg-blush max-md:pt-[var(--header-h)] md:min-h-[max(620px,45.4vw)]"
    >
      {/* Fondo cálido */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_20%_40%,#f3e9e1_0%,#efe3da_45%,#e8d9cd_100%)]" aria-hidden />

      {/* Imagen principal */}
      <div
        data-hero="image"
        className="invisible relative -z-10 aspect-[4/4.4] w-full overflow-hidden sm:aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[58%]"
      >
        <Media slot={media.hero} sizes="(min-width: 768px) 58vw, 100vw" priority quality={90} className="will-change-transform" />
        {/* Fundidos hacia el fondo crema */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#efe3da_0%,rgb(239_227_218/0.75)_9%,rgb(239_227_218/0)_26%)] max-md:hidden" aria-hidden />
        <div className="absolute inset-x-0 top-0 h-[17%] bg-[linear-gradient(180deg,rgb(239_227_218/0.6),rgb(239_227_218/0.25)_55%,transparent)]" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(0deg,#efe3da_0%,rgb(239_227_218/0)_100%)] md:hidden" aria-hidden />
      </div>

      {/* Arco decorativo */}
      <svg
        data-hero="arc"
        className="pointer-events-none absolute -z-[5] hidden md:block"
        style={{ right: '3.2%', top: '-12%', width: '34%', aspectRatio: '1' }}
        viewBox="0 0 100 100"
        aria-hidden
      >
        <circle
          cx="50"
          cy="50"
          r="49.6"
          fill="none"
          stroke="rgb(255 255 255 / 0.55)"
          strokeWidth="0.18"
          pathLength={1}
          strokeDasharray="0.62 0.38"
          strokeDashoffset={0}
          transform="rotate(-62 50 50)"
        />
      </svg>

      {/* Contenido */}
      <div className="container-x relative max-md:-mt-[18%] md:pt-[calc(var(--header-h)+max(24px,3.4vw))] md:pb-[2vw]">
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
                  {c.src ? <Image src={c.src} alt="" fill sizes="44px" className="object-cover" /> : <span className="absolute inset-0 bg-bronze-300" />}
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
        <span className="relative grid size-[clamp(46px,3.75vw,min(max(58px,4.028vw),116px))] place-items-center rounded-full border border-ink/70 bg-white/10 backdrop-blur-sm transition-[background-color,border-color,transform] duration-700 ease-[var(--ease-luxe)] group-hover:scale-110 group-hover:border-ink group-hover:bg-white/50">
          <span className="pulse-ring absolute inset-0 rounded-full border border-white/70" aria-hidden />
          <Play size={16} className="translate-x-[1px]" />
        </span>
        <span className="text-[clamp(12px,0.93vw,min(max(14px,0.972vw),28px))] text-cocoa">Ver video</span>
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
