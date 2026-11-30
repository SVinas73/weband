import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Lines } from '@/components/sections/PageHero'
import { CtaBand } from '@/components/sections/CtaBand'
import { Media } from '@/components/ui/Media'
import { ArrowRight, Clock, serviceIcons } from '@/components/ui/Icons'
import { services } from '@/content/services'
import { media } from '@/content/media'
import { formatDuration, formatPrice } from '@/content/site'

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Maquillaje profesional, peinados elegantes, novias y eventos especiales. Conocé todos nuestros servicios, duración y precios.',
}

const steps = [
  { n: '01', title: 'Reservá online', text: 'Elegí el servicio, el día y el horario que mejor te quede. Recibís tu código al instante.' },
  { n: '02', title: 'Asesoría previa', text: 'Te contactamos para conocer tu evento, tu vestuario y tus referencias.' },
  { n: '03', title: 'Tu momento', text: 'Llegás, te relajás y nosotras nos ocupamos de cada detalle con productos de alta gama.' },
  { n: '04', title: 'Brillá', text: 'Te vas lista, con un look que dura toda la noche y un kit de retoque.' },
]

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nuestros servicios"
        title={
          <Lines
            lines={[
              'Belleza para',
              <em key="e" className="font-[300] italic">
                cada ocasión
              </em>,
            ]}
          />
        }
        description="Diseñamos cada look a medida: tu piel, tu estilo y el momento que vas a vivir. Elegí el servicio ideal y reservá en minutos."
        image={media.pageHero.servicios}
        crumbs={[{ label: 'Servicios' }]}
      >
        <Link href="/reservar" className="btn btn-primary">
          Reservar mi cita <ArrowRight size={15} className="btn-arrow" />
        </Link>
      </PageHero>

      <section className="bg-cream py-[clamp(56px,6vw,110px)]" aria-label="Listado de servicios">
        <div className="container-x">
          <ul className="grid gap-[clamp(20px,2.2vw,36px)] md:grid-cols-2 xl:grid-cols-3" data-reveal="stagger">
            {services.map((s) => {
              const Icon = serviceIcons[s.icon]
              return (
                <li key={s.slug}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line-soft bg-cream-50/70 transition-[transform,box-shadow] duration-700 ease-[var(--ease-luxe)] hover:-translate-y-1 hover:shadow-lift">
                    <Link href={`/servicios/${s.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
                      <Media
                        slot={s.image}
                        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                        imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-cocoa backdrop-blur">
                        {s.category}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-[clamp(20px,1.8vw,30px)]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="font-serif text-[clamp(24px,1.9vw,30px)] font-[340] leading-tight tracking-[-0.015em] text-ink">
                            <Link href={`/servicios/${s.slug}`} className="after:absolute after:inset-0 group-hover:text-bronze-700">
                              {s.name}
                            </Link>
                          </h2>
                          <p className="mt-1 text-sm text-taupe">{s.tagline}</p>
                        </div>
                        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-bronze">
                          <Icon size={20} />
                        </span>
                      </div>
                      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-cocoa">{s.summary}</p>
                      <div className="mt-6 flex items-center justify-between border-t border-line-soft pt-5">
                        <div className="flex items-center gap-5 text-sm text-cocoa">
                          <span className="inline-flex items-center gap-2">
                            <Clock size={16} className="text-bronze" /> {formatDuration(s.duration)}
                          </span>
                          <span className="font-medium text-ink">
                            <span className="text-taupe">Desde </span>
                            {formatPrice(s.price)}
                          </span>
                        </div>
                        <span className="grid size-9 place-items-center rounded-full bg-blush text-ink transition-[background-color,transform] duration-700 group-hover:-rotate-45 group-hover:bg-bronze group-hover:text-white">
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-[clamp(56px,6vw,110px)]" aria-labelledby="process-title">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow" data-reveal="fade">
              Cómo trabajamos
            </p>
            <h2 id="process-title" className="h-section mt-3 text-ink" data-reveal="lines">
              <Lines
                lines={[
                  'Una experiencia',
                  <em key="e" className="font-[300] italic">
                    pensada en vos
                  </em>,
                ]}
              />
            </h2>
          </div>
          <ol className="mt-[clamp(32px,4vw,64px)] grid gap-8 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
            {steps.map((st) => (
              <li key={st.n} className="relative border-t border-line pt-6">
                <span className="font-serif text-[clamp(40px,3.4vw,56px)] font-[300] italic leading-none text-bronze-300">{st.n}</span>
                <h3 className="mt-4 font-serif text-2xl text-ink">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-cocoa">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
