import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

const base = (size = 20, props: P) => ({
  width: size,
  height: size,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
})

export function ArrowRight({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />
    </svg>
  )
}

export function ChevronLeft({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="M10 3.5 5.5 8l4.5 4.5" />
    </svg>
  )
}

export function ChevronRight({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  )
}

export function ChevronDown({ size = 12, ...p }: P) {
  return (
    <svg viewBox="0 0 12 12" {...base(size, p)}>
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  )
}

export function Plus({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="M8 2.5v11M2.5 8h11" />
    </svg>
  )
}

export function Close({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
    </svg>
  )
}

export function Menu({ size = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, p)}>
      <path d="M3 8h18M3 16h12" />
    </svg>
  )
}

export function Play({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 18 18" width={size} height={size} aria-hidden focusable={false} {...p}>
      <path d="M5 3.2v11.6a.6.6 0 0 0 .92.5l9.1-5.8a.6.6 0 0 0 0-1L5.92 2.7A.6.6 0 0 0 5 3.2Z" fill="currentColor" />
    </svg>
  )
}

export function Star({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden focusable={false} {...p}>
      <path d="m10 1.6 2.47 5.3 5.8.68-4.29 3.96 1.15 5.73L10 14.4l-5.13 2.87 1.15-5.73L1.73 7.58l5.8-.68L10 1.6Z" fill="currentColor" />
    </svg>
  )
}

export function Check({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  )
}

export function Clock({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 5.8V10l2.8 1.8" />
    </svg>
  )
}

export function Calendar({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <rect x="2.75" y="4" width="14.5" height="13" rx="2.5" />
      <path d="M2.75 8.25h14.5M6.5 2.5v3M13.5 2.5v3" />
    </svg>
  )
}

export function MapPin({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M10 18s5.75-5.1 5.75-9.6a5.75 5.75 0 1 0-11.5 0C4.25 12.9 10 18 10 18Z" />
      <circle cx="10" cy="8.4" r="2.1" />
    </svg>
  )
}

export function Phone({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M4.2 2.8h2.6l1.4 3.6-1.8 1.2a9.4 9.4 0 0 0 5.9 5.9l1.2-1.8 3.6 1.4v2.6a1.7 1.7 0 0 1-1.8 1.7C8.6 16.9 3.1 11.4 2.5 4.6a1.7 1.7 0 0 1 1.7-1.8Z" />
    </svg>
  )
}

export function Mail({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <rect x="2.5" y="4.25" width="15" height="11.5" rx="2.2" />
      <path d="m3.2 5.4 6.8 5.1 6.8-5.1" />
    </svg>
  )
}

export function User({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <circle cx="10" cy="6.8" r="3.3" />
      <path d="M3.8 17c.7-3.3 3.2-5.2 6.2-5.2s5.5 1.9 6.2 5.2" />
    </svg>
  )
}

export function Logout({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M8 3.5H5a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 5 16.5h3M12.5 13.5 16 10l-3.5-3.5M16 10H8" />
    </svg>
  )
}

export function Grid({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <rect x="3" y="3" width="5.5" height="5.5" rx="1.4" />
      <rect x="11.5" y="3" width="5.5" height="5.5" rx="1.4" />
      <rect x="3" y="11.5" width="5.5" height="5.5" rx="1.4" />
      <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.4" />
    </svg>
  )
}

export function List({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01" />
    </svg>
  )
}

export function Sliders({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M3 5.5h8M15 5.5h2M3 14.5h2M9 14.5h8" />
      <circle cx="13" cy="5.5" r="2" />
      <circle cx="7" cy="14.5" r="2" />
    </svg>
  )
}

export function Chat({ size = 18, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M4 15.5 2.8 18l3.7-1.4a8 8 0 1 0-2.5-1.1Z" />
    </svg>
  )
}

export function Trash({ size = 16, ...p }: P) {
  return (
    <svg viewBox="0 0 20 20" {...base(size, p)}>
      <path d="M3.5 5.5h13M8 5.5V3.8h4v1.7M5.2 5.5l.8 11h8l.8-11M8.5 8.5v5M11.5 8.5v5" />
    </svg>
  )
}

export function External({ size = 14, ...p }: P) {
  return (
    <svg viewBox="0 0 16 16" {...base(size, p)}>
      <path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5M12 9.5V13a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5H7" />
    </svg>
  )
}

/* ── Íconos de marca / servicios ─────────────────────────────── */

export function Lotus({ size = 40, ...p }: P) {
  return (
    <svg
      viewBox="0 0 64 42"
      width={size}
      height={(size * 42) / 64}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...p}
    >
      <path d="M32 39C24.2 30.2 23.6 14.6 32 3.5 40.4 14.6 39.8 30.2 32 39Z" />
      <path d="M32 39c-9.4-2.6-15.6-12-14.2-24.4C26.6 18.4 31.4 28 32 39Z" />
      <path d="M32 39c9.4-2.6 15.6-12 14.2-24.4C37.4 18.4 32.6 28 32 39Z" />
      <path d="M32 39C20.2 39.6 8.8 33.6 3 23.2c11.6-2 23.4 4.6 29 15.8Z" />
      <path d="M32 39c11.8.6 23.2-5.4 29-15.8-11.6-2-23.4 4.6-29 15.8Z" />
    </svg>
  )
}

export function Diamond({ size = 28, ...p }: P) {
  return (
    <svg viewBox="0 0 32 32" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="M9 5.5h14l5.5 7L16 27.5 3.5 12.5 9 5.5Z" />
      <path d="M3.5 12.5h25M12.5 5.5l-2.2 7L16 27.5l5.7-15-2.2-7M10.3 12.5 16 5.5l5.7 7" />
    </svg>
  )
}

export function Heart({ size = 28, ...p }: P) {
  return (
    <svg viewBox="0 0 32 32" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="M16 27S4 19.9 4 11.6A6.1 6.1 0 0 1 10.1 5.5c2.5 0 4.6 1.4 5.9 3.6 1.3-2.2 3.4-3.6 5.9-3.6A6.1 6.1 0 0 1 28 11.6C28 19.9 16 27 16 27Z" />
    </svg>
  )
}

export function Palette({ size = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="M8.2 6.6 9.6 8M14.4 6.6 13 8M8.2 17.4 9.6 16M14.4 17.4 13 16" />
      <rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.6" />
      <path d="M6 12h1.6M16.4 12H18M12 6v1.6M12 16.4V18" />
    </svg>
  )
}

export function Hair({ size = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="M12 4.2c-2.2 0-3.6 1.4-3.6 3 0 .9.4 1.6 1 2.1" />
      <path d="M12 4.2c2.2 0 3.6 1.4 3.6 3 0 .9-.4 1.6-1 2.1" />
      <path d="M9.4 9.3c-1.6.8-2.6 2.6-2.6 4.6 0 1.6.6 3 1.4 4M14.6 9.3c1.6.8 2.6 2.6 2.6 4.6 0 1.6-.6 3-1.4 4" />
      <path d="M10 11.2c.4 1.5 1.1 2.4 2 2.4s1.6-.9 2-2.4M8.2 18.2c1 .9 2.4 1.4 3.8 1.4s2.8-.5 3.8-1.4" />
      <circle cx="12" cy="5.8" r="0.4" />
    </svg>
  )
}

export function StarOutline({ size = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="m12 3.6 2.5 5.3 5.8.7-4.3 4 1.2 5.8L12 16.5l-5.2 2.9L8 13.6l-4.3-4 5.8-.7L12 3.6Z" />
    </svg>
  )
}

export function Sparkle({ size = 22, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, { strokeWidth: 1.2, ...p })}>
      <path d="M12 3.5c.6 4.4 2.1 5.9 6.5 6.5-4.4.6-5.9 2.1-6.5 6.5-.6-4.4-2.1-5.9-6.5-6.5 4.4-.6 5.9-2.1 6.5-6.5Z" />
      <path d="M18 15.5c.25 1.6.9 2.25 2.5 2.5-1.6.25-2.25.9-2.5 2.5-.25-1.6-.9-2.25-2.5-2.5 1.6-.25 2.25-.9 2.5-2.5Z" />
    </svg>
  )
}

export function DiamondSmall({ size = 22, ...p }: P) {
  return <Diamond size={size} {...p} />
}

export function HeartSmall({ size = 22, ...p }: P) {
  return <Heart size={size} {...p} />
}

/* ── Redes sociales ──────────────────────────────────────────── */

export function Instagram({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, { strokeWidth: 1.8, ...p })}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Facebook({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable={false} {...p}>
      <path
        fill="currentColor"
        d="M13.6 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.6 1.6-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.6v3.2h2.7v8h3.3Z"
      />
    </svg>
  )
}

export function WhatsApp({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable={false} {...p}>
      <path fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" d="M3.6 20.4 4.8 16A8.6 8.6 0 1 1 8 19.2l-4.4 1.2Z" />
      <path
        fill="currentColor"
        d="M9.1 7.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.9-2.2Z"
      />
    </svg>
  )
}

export function CalendarSolid({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable={false} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="4.5" fill="currentColor" />
      <rect x="7.2" y="8.6" width="9.6" height="8.2" rx="1.4" fill="none" stroke="var(--color-cream)" strokeWidth="1.5" />
      <path d="M7.4 11.4h9.2M10 6.6v3M14 6.6v3" stroke="var(--color-cream)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function TikTok({ size = 20, ...p }: P) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable={false} {...p}>
      <path fill="currentColor" d="M16.6 3c.3 2.1 1.6 3.6 3.9 3.8v3a7.3 7.3 0 0 1-3.9-1.2v6.2A5.8 5.8 0 1 1 10.8 9v3.1a2.8 2.8 0 1 0 2 2.7V3h3.8Z" />
    </svg>
  )
}

export const serviceIcons = {
  palette: Palette,
  hair: Hair,
  diamond: Diamond,
  star: StarOutline,
  heart: Heart,
  sparkle: Sparkle,
} as const
