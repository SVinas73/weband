import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { MediaSlot } from '@/content/media'
import { cn } from '@/lib/cn'
import { BrandMark } from './Logo'

type Props = {
  slot: MediaSlot
  sizes: string
  priority?: boolean
  preload?: boolean
  className?: string
  imgClassName?: string
  quality?: 75 | 90
  /** Mostrar la imagen completa (sin recortar) */
  contain?: boolean
}

/**
 * Espacio de imagen configurable. Siempre ocupa el 100% de su contenedor.
 * - Si el slot tiene `width`/`height` (resolución real), la imagen NUNCA se
 *   muestra más grande que el original: si el espacio la supera, queda a su
 *   tamaño real con bordes difuminados sobre una copia desenfocada.
 * - Si `slot.src` es null muestra un placeholder con la etiqueta del espacio.
 */
export function Media({ slot, sizes, priority, preload, className, imgClassName, quality = 75, contain }: Props) {
  priority = priority || preload
  if (!slot.src) {
    return (
      <div
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-sand via-blush to-bronze-300/60 p-6 text-center',
          className,
        )}
        role="img"
        aria-label={slot.alt}
      >
        <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_20%,#fff_0,transparent_55%)]" />
        <BrandMark px={72} className="relative size-[64px] opacity-80" />
        <span className="relative max-w-[22ch] text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-bronze-700/80">
          {slot.label ?? 'Agregá tu imagen'}
        </span>
      </div>
    )
  }

  const img = (
    <Image
      src={slot.src}
      alt={slot.alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? 'high' : undefined}
      quality={quality}
      className={cn(contain ? 'object-contain' : 'object-cover', imgClassName, !slot.width && className)}
      style={slot.position ? { objectPosition: slot.position } : undefined}
    />
  )
  if (!slot.width || !slot.height) return img

  return (
    <div className={cn('media-fit', className)} style={{ '--mw': `${slot.width}px`, '--mh': `${slot.height}px` } as CSSProperties}>
      {/* Copia muy desenfocada (miniatura liviana) para llenar el espacio */}
      <Image src={slot.src} alt="" aria-hidden fill sizes="96px" quality={75} className="media-fit-backdrop" />
      <div className="media-fit-fg">{img}</div>
    </div>
  )
}
