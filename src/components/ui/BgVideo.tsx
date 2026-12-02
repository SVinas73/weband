'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'

/** Video de fondo silencioso en loop. Con "reducir movimiento" queda en pausa (se ve el póster). */
export function BgVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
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
  return (
    <video
      ref={ref}
      className={cn('absolute inset-0 size-full object-cover', className)}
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
}
