import Link from 'next/link'
import { ArrowRight } from '@/components/ui/Icons'
import { featuredServices } from '@/content/services'
import { ServiceCard } from './ServiceCard'

export function ServicesSection() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-title"
      className="bg-cream pb-[clamp(36px,3.5vw,min(max(56px,3.889vw),112px))] pt-[clamp(32px,2.75vw,min(max(44px,3.056vw),88px))]"
    >
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Servicios
            </p>
            <h2 id="services-title" className="h-section mt-[clamp(8px,0.9vw,min(max(14px,0.972vw),28px))] text-ink" data-reveal="lines">
              <span className="line-mask">
                <span>Servicios de belleza para cada ocasión</span>
              </span>
            </h2>
          </div>
          <Link
            href="/servicios"
            className="group inline-flex shrink-0 items-center gap-3 pb-1 text-[clamp(13px,0.9vw,min(max(14px,0.972vw),28px))] text-ink"
            data-reveal="fade"
          >
            <span className="link-underline">Ver todos los servicios</span>
            <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </div>

        <ul
          className="mt-[clamp(20px,1.7vw,min(max(28px,1.944vw),56px))] grid grid-cols-1 gap-[clamp(12px,1.37vw,min(max(22px,1.528vw),44px))] sm:grid-cols-2 lg:grid-cols-4"
          data-reveal="stagger"
        >
          {featuredServices.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
