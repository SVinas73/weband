'use client'

import { AbsoluteFill, Img, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { featuredServices } from '@/content/services'
import { media } from '@/content/media'
import { brand } from '@/content/site'

/**
 * Video de marca generado con Remotion a partir de las imágenes del sitio.
 * Se muestra en "Ver video" mientras no cargues tu propio video
 * (ver `media.heroVideo` en src/content/media.ts).
 */
export const REEL = { fps: 30, width: 1920, height: 1080, durationInFrames: 480 }

const C = { cream: '#f8f0ea', blush: '#efe3da', ink: '#2a1e17', bronze: '#a07855' }
const serif = 'var(--font-newsreader), Georgia, serif'
const sans = 'var(--font-dm-sans), system-ui, sans-serif'
const ease = Easing.bezier(0.22, 1, 0.36, 1)

function KenBurns({ src, from = 1.14, to = 1, position = 'center' }: { src: string | null; from?: number; to?: number; position?: string }) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const s = interpolate(frame, [0, durationInFrames], [from, to], { extrapolateRight: 'clamp' })
  if (!src) return <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.blush}, #d9c2ad)` }} />
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, transform: `scale(${s})` }} />
    </AbsoluteFill>
  )
}

function RiseText({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const frame = useCurrentFrame()
  const p = interpolate(frame - delay, [0, 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  return (
    <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
      <div style={{ transform: `translateY(${(1 - p) * 110}%)`, opacity: p, ...style }}>{children}</div>
    </div>
  )
}

function Intro() {
  const frame = useCurrentFrame()
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return (
    <AbsoluteFill style={{ background: C.blush, opacity: fadeOut }}>
      <AbsoluteFill style={{ left: '38%' }}>
        <KenBurns src={media.hero.src} position={media.hero.position} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${C.blush} 36%, rgba(239,227,218,0.6) 48%, rgba(239,227,218,0) 64%)` }} />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140 }}>
        <RiseText delay={8} style={{ fontFamily: sans, fontSize: 22, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#4a3a30' }}>
          Maquillaje y peinados para eventos
        </RiseText>
        <div style={{ height: 28 }} />
        <RiseText delay={16} style={{ fontFamily: serif, fontWeight: 320, fontSize: 168, lineHeight: 0.95, color: C.ink, letterSpacing: '-0.03em' }}>
          Tu belleza,
        </RiseText>
        <RiseText delay={24} style={{ fontFamily: serif, fontWeight: 320, fontSize: 168, lineHeight: 0.95, color: C.ink, letterSpacing: '-0.03em' }}>
          nuestro <em style={{ fontWeight: 300 }}>arte</em>
        </RiseText>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function ServiceScene({ index }: { index: number }) {
  const s = featuredServices[index]
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 })
  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <KenBurns src={s.image.src} from={1.18} to={1.04} position={s.image.position} />
      <AbsoluteFill style={{ background: 'linear-gradient(0deg, rgba(30,20,14,0.78) 0%, rgba(30,20,14,0.15) 45%, rgba(30,20,14,0) 70%)' }} />
      <AbsoluteFill style={{ justifyContent: 'flex-end', padding: '0 140px 120px' }}>
        <RiseText delay={4} style={{ fontFamily: sans, fontSize: 22, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>
          {String(index + 1).padStart(2, '0')} — Servicios
        </RiseText>
        <RiseText delay={9} style={{ fontFamily: serif, fontWeight: 320, fontSize: 132, color: '#fff', letterSpacing: '-0.025em', lineHeight: 1 }}>
          {s.name}
        </RiseText>
        <RiseText delay={15} style={{ fontFamily: sans, fontSize: 34, color: 'rgba(255,255,255,0.85)', marginTop: 10 }}>
          {s.tagline}
        </RiseText>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function EndCard() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const pop = spring({ frame, fps, config: { damping: 18, stiffness: 90 }, durationInFrames: 40 })
  const appear = interpolate(frame, [14, 44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center', justifyContent: 'center' }}>
      <Img src={brand.logo} style={{ width: 300, height: 300, transform: `scale(${0.8 + pop * 0.2}) rotate(${(1 - pop) * -8}deg)`, opacity: pop }} />
      <div style={{ opacity: appear, textAlign: 'center', marginTop: 36, transform: `translateY(${(1 - appear) * 20}px)` }}>
        <div style={{ fontFamily: serif, fontSize: 64, fontWeight: 400, color: C.ink, lineHeight: 1.1 }}>{brand.name}</div>
        <div
          style={{ fontFamily: sans, fontSize: 64, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#6f4f36', lineHeight: 1.1 }}
        >
          {brand.subtitle}
        </div>
        <div
          style={{
            marginTop: 56,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            background: C.bronze,
            color: '#fff',
            borderRadius: 999,
            padding: '26px 54px',
            fontFamily: sans,
            fontSize: 30,
          }}
        >
          Reservá tu cita →
        </div>
      </div>
    </AbsoluteFill>
  )
}

export function BrandReel() {
  return (
    <AbsoluteFill style={{ background: C.blush }}>
      <Sequence durationInFrames={150}>
        <Intro />
      </Sequence>
      {featuredServices.slice(0, 4).map((s, i) => (
        <Sequence key={s.slug} from={140 + i * 48} durationInFrames={60}>
          <ServiceScene index={i} />
        </Sequence>
      ))}
      <Sequence from={330}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  )
}
