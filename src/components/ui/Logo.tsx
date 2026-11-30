import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { brand } from '@/content/site'

type Props = {
  className?: string
  /** Versión reducida (menú móvil, panel) */
  compact?: boolean
  tone?: 'dark' | 'light'
  href?: string | null
  /** Ocultar el texto y mostrar solo el emblema */
  markOnly?: boolean
}

/** Emblema oficial (circular, fondo transparente). */
export function BrandMark({ size = 56, className, priority }: { size?: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src={brand.logo}
      alt=""
      width={size}
      height={size}
      sizes={`${size}px`}
      preload={priority}
      quality={90}
      className={cn('shrink-0 select-none rounded-full', className)}
      draggable={false}
    />
  )
}

/**
 * Logotipo: emblema oficial + nombre y rubro.
 * Ambas líneas tienen la misma altura de letra (pedido de la marca): el serif
 * se compensa un 12% porque su altura de mayúsculas es menor que la del sans.
 */
export function Logo({ className, compact, tone = 'dark', href = '/', markOnly }: Props) {
  const text = compact ? 'text-[12.5px] sm:text-[13px]' : 'text-[13px] sm:text-[14px] xl:text-[clamp(14px,1.12vw,17.5px)]'
  const content = (
    <>
      <BrandMark
        size={compact ? 46 : 60}
        priority
        className={cn(
          'transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:rotate-[-6deg]',
          compact ? 'size-[42px]' : 'size-[46px] sm:size-[50px] xl:size-[clamp(50px,3.9vw,60px)]',
        )}
      />
      {!markOnly && (
        <span className={cn('flex flex-col leading-[1.12]', text)}>
          <span
            className={cn('whitespace-nowrap font-serif text-[1.12em] leading-[1.05] tracking-[-0.005em]', tone === 'dark' ? 'text-ink' : 'text-cream')}
            style={{ fontWeight: 430 }}
          >
            {brand.name}
          </span>
          <span className={cn('whitespace-nowrap font-sans font-medium uppercase tracking-[0.06em]', tone === 'dark' ? 'text-bronze-700' : 'text-cream/75')}>
            {brand.subtitle}
          </span>
        </span>
      )}
    </>
  )
  const cls = cn('group inline-flex items-center gap-2.5 sm:gap-3', className)
  if (!href) return <span className={cls}>{content}</span>
  return (
    <Link href={href} className={cls} aria-label={`${brand.name} — ${brand.subtitle} · Inicio`}>
      {content}
    </Link>
  )
}
