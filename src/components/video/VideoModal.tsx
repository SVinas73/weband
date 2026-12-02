'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { Close } from '@/components/ui/Icons'
import { Portal } from '@/components/ui/Portal'
import { media } from '@/content/media'
import { ReelStage } from './ReelStage'

/** Convierte una URL de YouTube/Vimeo en una URL de embed segura (lista blanca). */
function toEmbed(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(u.pathname.slice(1))}?autoplay=1&rel=0`
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = u.searchParams.get('v') ?? u.pathname.split('/').pop()
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0` : null
    }
    if (host === 'vimeo.com') return `https://player.vimeo.com/video/${encodeURIComponent(u.pathname.split('/').filter(Boolean)[0] ?? '')}?autoplay=1`
    return null
  } catch {
    return null
  }
}

/**
 * "Ver video": el cuadro tiene la forma del video (vertical) y ocupa todo el
 * alto disponible, en PC y en celular. El video se ve tal cual: sin fondos
 * desenfocados, sin filtros y sin capas encima.
 */
export default function VideoModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const video = media.heroVideo
  const embed = !video.src && video.embedUrl ? toEmbed(video.embedUrl) : null

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  return (
    <Portal>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 p-3 [animation:fade-in_.5s_ease] sm:p-6"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid size-12 place-items-center rounded-full bg-cream text-ink shadow-lift transition hover:rotate-90 sm:right-6 sm:top-6"
          aria-label="Cerrar video"
        >
          <Close />
        </button>
        <div
          className={
            video.src || embed
              ? 'relative overflow-hidden rounded-[18px] bg-ink shadow-2xl portrait:aspect-[9/16] portrait:h-[min(86dvh,calc(94vw*16/9))] landscape:aspect-video landscape:w-[min(94vw,calc((100dvh-48px)*16/9))]'
              : 'relative aspect-[var(--reel-ar)] h-[min(92dvh,calc(94vw/var(--reel-ar)))] overflow-hidden rounded-[18px] bg-ink shadow-2xl'
          }
          style={{ '--reel-ar': (media.reelVideo.width / media.reelVideo.height).toFixed(4) } as CSSProperties}
        >
          {video.src ? (
            <video src={video.src} poster={video.poster ?? undefined} controls autoPlay playsInline className="absolute inset-0 size-full object-contain" />
          ) : embed ? (
            <iframe
              src={embed}
              title={video.title}
              className="absolute inset-0 size-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
            />
          ) : (
            <ReelStage mode="full" />
          )}
        </div>
      </div>
    </Portal>
  )
}
