import Link from 'next/link'
import { Media } from '@/components/ui/Media'
import { BgVideo } from '@/components/ui/BgVideo'
import type { MediaSlot } from '@/content/media'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  image?: MediaSlot
  /** Video de fondo (reemplaza a la imagen) */
  video?: { src: string; poster?: string; width?: number; height?: number }
  /** La imagen ocupa toda la portada (el texto va sobre su zona clara) */
  bleed?: boolean
  /** Imagen lateral completa, sin recortar (ej. composiciones con elementos en todo el ancho) */
  contain?: boolean
  crumbs?: { label: string; href?: string }[]
  children?: ReactNode
}

/** Encabezado de páginas internas: mismo lenguaje visual que el hero de la home. */
export function PageHero({ eyebrow, title, description, image, video, bleed, contain, crumbs, children }: Props) {
  const side = !bleed && (image || video)
  // En celular la foto/video va arriba del título con su forma real (o 4:3 si es vertical y se recorta)
  const mobileRatio =
    video?.width && video.height ? `${video.width} / ${video.height}` : contain && image?.width && image.height ? `${image.width} / ${image.height}` : '4 / 3'
  return (
    <section className="grain relative isolate overflow-hidden bg-blush pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_20%_40%,#f3e9e1_0%,#efe3da_45%,#e8d9cd_100%)]" aria-hidden />
      {bleed && image && (
        <div className="absolute inset-0 -z-10 overflow-hidden" data-reveal="fade">
          <div className="absolute inset-[-6%_0] max-md:opacity-35" data-parallax="0.08">
            <Media slot={image} sizes="(min-width: 768px) 100vw, 230vw" preload quality={90} />
          </div>
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,#efe3da_0%,rgb(239_227_218/0.82)_28%,rgb(239_227_218/0)_58%)] max-md:bg-blush/40"
            aria-hidden
          />
        </div>
      )}
      {side && (
        <div
          className={cn('page-hero-media relative -z-10 overflow-hidden md:absolute md:inset-y-0 md:right-0', contain ? 'md:w-[56%]' : 'md:w-[46%]')}
          style={{ '--m-ar': mobileRatio } as CSSProperties}
          data-reveal="fade"
        >
          <div
            className={contain ? 'feather-edges absolute inset-0 md:inset-y-[4%] md:left-[2%] md:right-0' : 'absolute inset-0 md:inset-[-8%_0]'}
            data-parallax={contain ? undefined : '0.12'}
          >
            {video ? (
              <BgVideo src={video.src} poster={video.poster} width={video.width} height={video.height} />
            ) : (
              image && (
                <Media slot={image} sizes={`(min-width: 768px) ${Math.min(image.width ?? 1600, 2048)}px, 100vw`} preload quality={90} contain={contain} />
              )
            )}
          </div>
          {!contain && (
            <div
              className="absolute inset-0 bg-[linear-gradient(90deg,#efe3da_0%,rgb(239_227_218/0.7)_14%,rgb(239_227_218/0)_42%)] max-md:hidden"
              aria-hidden
            />
          )}
        </div>
      )}
      <div className={cn('container-x relative py-[clamp(48px,6vw,min(max(96px,6.667vw),192px))]', side && 'max-md:pt-3')}>
        <div className="max-w-[min(min(max(680px,47.222vw),1360px),52vw)] max-md:max-w-none">
          {crumbs && (
            <nav aria-label="Ruta" className="mb-6" data-reveal="fade">
              <ol className="flex flex-wrap items-center gap-2 text-[0.75rem] text-taupe">
                <li>
                  <Link href="/" className="link-underline hover:text-ink">
                    Inicio
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <span aria-hidden>/</span>
                    {c.href ? (
                      <Link href={c.href} className="link-underline hover:text-ink">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-cocoa">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="eyebrow" data-reveal="fade">
            {eyebrow}
          </p>
          <h1 className="h-page mt-[clamp(12px,1.4vw,min(max(20px,1.389vw),41px))] text-ink" data-reveal="lines">
            {title}
          </h1>
          {description && (
            <p className="text-lead mt-[clamp(16px,1.8vw,min(max(28px,1.944vw),56px))] max-w-[44ch] text-cocoa" data-reveal="up" data-delay="0.15">
              {description}
            </p>
          )}
          {children && (
            <div className="mt-[clamp(20px,2.2vw,min(max(32px,2.222vw),64px))]" data-reveal="up" data-delay="0.25">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/** Título de página en líneas animadas */
export function Lines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span>{l}</span>
        </span>
      ))}
    </>
  )
}
