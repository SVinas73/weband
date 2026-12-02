'use client'

import Image from 'next/image'
import { useEffect, useRef, type CSSProperties } from 'react'
import { cn } from '@/lib/cn'

type Props = { src: string; poster?: string; width?: number; height?: number; className?: string }

/**
 * Video de fondo silencioso en loop. Con `width`/`height` (resolución real)
 * nunca se muestra más grande que el original: el resto se llena con el póster
 * desenfocado y los bordes se funden. Con "reducir movimiento" queda en pausa.
 */
export function BgVideo({ src, poster, width, height, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause()
      return
    }
    v.play().catch(() => {})
  }, [])
  const video = (
    <video
      ref={ref}
      className={cn('absolute inset-0 size-full object-cover', !width && className)}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      disablePictureInPicture
    />
  )
  if (!width || !height) return video
  return (
    <div className={cn('media-fit', className)} style={{ '--mw': `${width}px`, '--mh': `${height}px` } as CSSProperties}>
      {poster && <Image src={poster} alt="" aria-hidden fill sizes="96px" className="media-fit-backdrop" />}
      <div className="media-fit-fg">{video}</div>
    </div>
  )
}
