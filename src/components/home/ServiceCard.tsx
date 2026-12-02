import Link from 'next/link'
import { Media } from '@/components/ui/Media'
import { ArrowRight, serviceIcons } from '@/components/ui/Icons'
import type { Service } from '@/content/services'
import { cn } from '@/lib/cn'

export function ServiceCard({
  service,
  className,
  sizes = '(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw',
}: {
  service: Service
  className?: string
  sizes?: string
}) {
  const Icon = serviceIcons[service.icon]
  return (
    <Link
      href={`/servicios/${service.slug}`}
      className={cn(
        'group relative isolate block aspect-[1.168] overflow-hidden rounded-[clamp(12px,0.9vw,min(max(14px,0.972vw),28px))] bg-sand shadow-[0_1px_2px_rgb(74_58_48/0.06)] transition-[transform,box-shadow] duration-700 ease-[var(--ease-luxe)] hover:-translate-y-1 hover:shadow-lift',
        className,
      )}
    >
      <Media
        slot={service.image}
        sizes={sizes}
        quality={90}
        imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.07]"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(40_26_18/0)_38%,rgb(40_26_18/0.32)_62%,rgb(40_26_18/0.72)_100%)] transition-opacity duration-700 group-hover:opacity-90"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-[10px] rounded-[clamp(8px,0.6vw,min(max(10px,0.694vw),20px))] border border-white/0 transition-[border-color,inset] duration-700 ease-[var(--ease-luxe)] group-hover:inset-[12px] group-hover:border-white/45"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-[clamp(14px,1.25vw,min(max(20px,1.389vw),40px))] pb-[clamp(12px,1vw,min(max(18px,1.25vw),36px))] text-white">
        <div className="min-w-0">
          <span className="mb-[clamp(10px,0.95vw,min(max(14px,0.972vw),28px))] grid size-[clamp(34px,2.95vw,min(max(44px,3.056vw),88px))] place-items-center rounded-full border border-white/80 text-white transition-[background-color,border-color] duration-700 group-hover:border-white group-hover:bg-white/15">
            <Icon size={20} />
          </span>
          <h3 className="text-[clamp(14.5px,1.27vw,min(max(19px,1.319vw),38px))] font-medium leading-tight tracking-[-0.005em]">{service.name}</h3>
          <p className="mt-1 line-clamp-2 text-[clamp(11px,0.84vw,min(max(13px,0.903vw),26px))] leading-snug text-white/85">{service.tagline}</p>
        </div>
        <span
          className="grid size-[clamp(32px,2.4vw,min(max(38px,2.639vw),76px))] shrink-0 place-items-center rounded-full bg-white/35 text-ink backdrop-blur-md transition-[background-color,transform] duration-700 ease-[var(--ease-luxe)] group-hover:-rotate-45 group-hover:bg-white"
          aria-hidden
        >
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}
