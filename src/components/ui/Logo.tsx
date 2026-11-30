import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { brand } from '@/content/site'

type Size = 'header' | 'menu' | 'sidebar' | 'footer' | 'hero'

type Props = {
  className?: string
  size?: Size
  /** inline: emblema + texto al costado · stacked: emblema arriba, texto centrado debajo */
  layout?: 'inline' | 'stacked'
  tone?: 'dark' | 'light'
  href?: string | null
  /** Solo el emblema, sin texto */
  markOnly?: boolean
}

/** Emblema oficial (circular, fondo transparente). Sin animaciones. */
export function BrandMark({ px, className, priority }: { px: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src={brand.logo}
      alt=""
      width={px}
      height={px}
      sizes={`${px}px`}
      preload={priority}
      quality={90}
      className={cn('shrink-0 select-none rounded-full', className)}
      draggable={false}
    />
  )
}

// Tamaño del emblema y del texto para cada ubicación.
const SIZES: Record<Size, { px: number; mark: string; text: string }> = {
  header: {
    px: 96,
    mark: 'size-[54px] sm:size-[62px] xl:size-[clamp(66px,5.6vw,90px)]',
    text: 'text-[clamp(12.5px,3.5vw,14px)] sm:text-[15px] xl:text-[clamp(15px,1.22vw,19px)]',
  },
  menu: { px: 64, mark: 'size-[56px]', text: 'text-[clamp(12.5px,3.5vw,14px)]' },
  sidebar: { px: 160, mark: 'size-[120px]', text: 'text-[14px]' },
  footer: { px: 240, mark: 'size-[150px] md:size-[clamp(170px,13vw,210px)]', text: 'text-[16px] md:text-[clamp(16px,1.3vw,20px)]' },
  hero: { px: 360, mark: 'size-[220px] md:size-[300px]', text: 'text-[18px] md:text-[22px]' },
}

/**
 * Logotipo: emblema oficial + nombre y rubro.
 * Ambas líneas tienen la misma altura de letra (pedido de la marca): el serif
 * se compensa un 12% porque su altura de mayúsculas es menor que la del sans.
 */
export function Logo({ className, size = 'header', layout = 'inline', tone = 'dark', href = '/', markOnly }: Props) {
  const s = SIZES[size]
  const stacked = layout === 'stacked'
  const content = (
    <>
      <BrandMark px={s.px} priority={size === 'header'} className={cn(s.mark, 'shadow-[0_6px_22px_-12px_rgb(111_79_54/0.55)]')} />
      {!markOnly && (
        <span className={cn('flex flex-col leading-[1.12]', stacked && 'items-center text-center', s.text)}>
          <span
            className={cn('whitespace-nowrap font-serif text-[1.12em] leading-[1.05] tracking-[-0.005em]', tone === 'dark' ? 'text-ink' : 'text-cream')}
            style={{ fontWeight: 430 }}
          >
            {brand.name}
          </span>
          <span className={cn('whitespace-nowrap font-sans font-medium uppercase tracking-[0.06em]', tone === 'dark' ? 'text-bronze-700' : 'text-cream/80')}>
            {brand.subtitle}
          </span>
        </span>
      )}
    </>
  )
  const cls = cn('inline-flex', stacked ? 'flex-col items-center gap-4' : 'items-center gap-3 xl:gap-4', className)
  if (!href) return <span className={cls}>{content}</span>
  return (
    <Link href={href} className={cls} aria-label={`${brand.name} — ${brand.subtitle} · Inicio`}>
      {content}
    </Link>
  )
}
