import Link from 'next/link'
import { Media } from '@/components/ui/Media'
import type { MediaSlot } from '@/content/media'
import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  image?: MediaSlot
  crumbs?: { label: string; href?: string }[]
  children?: ReactNode
}

/** Encabezado de páginas internas: mismo lenguaje visual que el hero de la home. */
export function PageHero({ eyebrow, title, description, image, crumbs, children }: Props) {
  return (
    <section className="grain relative isolate overflow-hidden bg-blush pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_90%_at_20%_40%,#f3e9e1_0%,#efe3da_45%,#e8d9cd_100%)]" aria-hidden />
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[46%] overflow-hidden md:block" data-reveal="fade">
          <div className="absolute inset-[-8%_0]" data-parallax="0.12">
            <Media slot={image} sizes="46vw" preload />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#efe3da_0%,rgb(239_227_218/0.7)_14%,rgb(239_227_218/0)_42%)]" aria-hidden />
        </div>
      )}
      <div className="container-x relative py-[clamp(48px,6vw,96px)]">
        <div className="max-w-[min(680px,52vw)] max-md:max-w-none">
          {crumbs && (
            <nav aria-label="Ruta" className="mb-6" data-reveal="fade">
              <ol className="flex flex-wrap items-center gap-2 text-[12px] text-taupe">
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
          <h1 className="h-page mt-[clamp(12px,1.4vw,20px)] text-ink" data-reveal="lines">
            {title}
          </h1>
          {description && (
            <p className="text-lead mt-[clamp(16px,1.8vw,28px)] max-w-[44ch] text-cocoa" data-reveal="up" data-delay="0.15">
              {description}
            </p>
          )}
          {children && (
            <div className="mt-[clamp(20px,2.2vw,32px)]" data-reveal="up" data-delay="0.25">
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
