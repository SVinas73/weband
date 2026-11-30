import Link from 'next/link'
import { ArrowRight } from '@/components/ui/Icons'
import { featuredServices } from '@/content/services'
import { ServiceCard } from './ServiceCard'

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="services-title" className="bg-cream pb-[clamp(36px,3.5vw,56px)] pt-[clamp(32px,2.75vw,44px)]">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Nuestros servicios
            </p>
            <h2 id="services-title" className="h-section mt-[clamp(8px,0.9vw,14px)] text-ink" data-reveal="lines">
              <span className="line-mask">
                <span>
                  Servicios de belleza para <em className="font-[300] italic">cada ocasión</em>
                </span>
              </span>
            </h2>
          </div>
          <Link href="/servicios" className="group inline-flex shrink-0 items-center gap-3 pb-1 text-[clamp(13px,0.9vw,14px)] text-ink" data-reveal="fade">
            <span className="link-underline">Ver todos los servicios</span>
            <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mt-[clamp(20px,1.7vw,28px)] grid grid-cols-1 gap-[clamp(12px,1.37vw,22px)] sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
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
