'use client'

import { useEffect, useRef } from 'react'
import { Player } from '@remotion/player'
import { Portal } from '@/components/ui/Portal'
import { Close } from '@/components/ui/Icons'
import { media } from '@/content/media'
import { BrandReel, REEL } from './BrandReel'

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
        className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md [animation:fade-in_.5s_ease]"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-cream text-ink transition hover:rotate-90 sm:right-8 sm:top-8"
          aria-label="Cerrar video"
        >
          <Close />
        </button>
        <div className="aspect-video w-full max-w-[1200px] overflow-hidden rounded-[18px] bg-ink shadow-2xl">
          {video.src ? (
            <video src={video.src} poster={video.poster ?? undefined} controls autoPlay playsInline className="size-full object-cover" />
          ) : embed ? (
            <iframe
              src={embed}
              title={video.title}
              className="size-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
            />
          ) : (
            <Player
              component={BrandReel}
              durationInFrames={REEL.durationInFrames}
              fps={REEL.fps}
              compositionWidth={REEL.width}
              compositionHeight={REEL.height}
              style={{ width: '100%', height: '100%' }}
              controls
              autoPlay
              loop
              clickToPlay
              acknowledgeRemotionLicense
            />
          )}
        </div>
      </div>
    </Portal>
  )
}
