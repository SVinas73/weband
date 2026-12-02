'use client'

import { AbsoluteFill, Img, Sequence, Video, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { getService, photos } from '@/content/services'
import { media } from '@/content/media'
import { brand } from '@/content/site'

/**
 * Video de marca generado con Remotion ("Ver video" del hero):
 *  1. Intro con el video /videoelegible.mp4 y "Tu belleza, nuestro arte".
 *  2. Servicios con las fotos /maqpro.jpeg, /maqnov.jpeg y /pein.jpeg.
 *  3. Cierre con el logotipo.
 */
export const REEL = { fps: 30, width: 1920, height: 1080, durationInFrames: 450 }

const SCENES = [
  { slug: 'maquillaje-profesional', photo: photos.maqpro },
  { slug: 'maquillaje-de-novia', photo: photos.maqnov },
  { slug: 'peinados-elegantes', photo: photos.pein },
]

const C = { cream: '#f8f0ea', blush: '#efe3da', ink: '#2a1e17', bronze: '#a07855' }
const serif = 'var(--font-newsreader), Georgia, serif'
const sans = 'var(--font-dm-sans), system-ui, sans-serif'
const ease = Easing.bezier(0.22, 1, 0.36, 1)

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
  const fadeOut = interpolate(frame, [132, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const frameIn = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp', easing: ease })
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 90% at 30% 45%, #f6eee7 0%, ${C.blush} 55%, #e8d9cd 100%)`, opacity: fadeOut }}>
      {/* Video en marco de arco */}
      <div
        style={{
          position: 'absolute',
          right: 170,
          top: 90,
          width: 560,
          height: 900,
          borderRadius: '280px 280px 28px 28px',
          overflow: 'hidden',
          boxShadow: '0 40px 90px -40px rgba(74,58,48,0.55)',
          clipPath: `inset(${(1 - frameIn) * 100}% 0 0 0 round 280px 280px 28px 28px)`,
        }}
      >
        <Video src={media.reelIntroVideo} muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 - frameIn * 0.08})` }} />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 140,
          top: 60,
          width: 620,
          height: 960,
          borderRadius: '310px 310px 40px 40px',
          border: '1.5px solid rgba(160,120,85,0.45)',
          opacity: frameIn,
        }}
      />
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: 140 }}>
        <RiseText delay={8} style={{ fontFamily: sans, fontSize: 22, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#4a3a30' }}>
          Maquillaje y peinados para eventos
        </RiseText>
        <div style={{ height: 28 }} />
        <RiseText delay={16} style={{ fontFamily: serif, fontWeight: 320, fontSize: 160, lineHeight: 0.95, color: C.ink, letterSpacing: '-0.03em' }}>
          Tu belleza,
        </RiseText>
        <RiseText delay={24} style={{ fontFamily: serif, fontWeight: 320, fontSize: 160, lineHeight: 0.95, color: C.ink, letterSpacing: '-0.03em' }}>
          nuestro arte
        </RiseText>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function ServiceScene({ index }: { index: number }) {
  const scene = SCENES[index]
  const s = getService(scene.slug)
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 22 })
  const zoom = interpolate(frame, [0, durationInFrames], [1.12, 1.02], { extrapolateRight: 'clamp' })
  const right = index % 2 === 0
  return (
    <AbsoluteFill style={{ opacity: enter, background: C.cream }}>
      {/* Fondo: la misma foto muy desenfocada para dar calidez */}
      <AbsoluteFill style={{ overflow: 'hidden', opacity: 0.35 }}>
        <Img src={scene.photo.src} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(60px) saturate(0.8)', transform: 'scale(1.3)' }} />
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 90,
          [right ? 'right' : 'left']: 170,
          width: 640,
          height: 900,
          borderRadius: 28,
          overflow: 'hidden',
          boxShadow: '0 40px 90px -40px rgba(74,58,48,0.6)',
        }}
      >
        <Img
          src={scene.photo.src}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: scene.photo.position, transform: `scale(${zoom})` }}
        />
      </div>
      <AbsoluteFill style={{ justifyContent: 'center', paddingLeft: right ? 140 : 980, paddingRight: right ? 900 : 140 }}>
        <RiseText delay={4} style={{ fontFamily: sans, fontSize: 22, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#7b6a5d' }}>
          {String(index + 1).padStart(2, '0')} — Servicios
        </RiseText>
        <div style={{ height: 22 }} />
        <RiseText delay={9} style={{ fontFamily: serif, fontWeight: 320, fontSize: 104, color: C.ink, letterSpacing: '-0.025em', lineHeight: 1 }}>
          {s?.name}
        </RiseText>
        <RiseText delay={15} style={{ fontFamily: sans, fontSize: 34, color: '#4a3a30', marginTop: 18 }}>
          {s?.tagline}
        </RiseText>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function EndCard() {
  const frame = useCurrentFrame()
  const pop = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' })
  const appear = interpolate(frame, [14, 44], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease })
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center', justifyContent: 'center' }}>
      <Img src={brand.logo} style={{ width: 340, height: 340, opacity: pop }} />
      <div style={{ opacity: appear, textAlign: 'center', marginTop: 36 }}>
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
      {SCENES.map((scene, i) => (
        <Sequence key={scene.slug} from={140 + i * 60} durationInFrames={70}>
          <ServiceScene index={i} />
        </Sequence>
      ))}
      <Sequence from={320}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  )
}
