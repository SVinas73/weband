import type { Metadata } from 'next'
import { BookingWizard } from '@/components/booking/BookingWizard'
import { Stars } from '@/components/ui/Stars'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Reservar cita',
  description: 'Reservá tu cita online: elegí el servicio, la fecha y el horario disponible en minutos.',
}

export default async function ReservarPage({ searchParams }: PageProps<'/reservar'>) {
  const sp = await searchParams
  const servicio = typeof sp.servicio === 'string' ? sp.servicio : undefined
  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-blush pt-[var(--header-h)]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_20%_40%,#f3e9e1_0%,#efe3da_45%,#e8d9cd_100%)]" aria-hidden />
        <div className="container-x flex flex-col justify-between gap-6 py-[clamp(36px,4.4vw,72px)] md:flex-row md:items-end">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Reservá tu cita
            </p>
            <h1 className="h-page mt-3 text-ink" data-reveal="lines">
              <span className="line-mask">
                <span>
                  Tu próxima versión, <em className="font-[300] italic">empieza acá</em>
                </span>
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3 text-sm text-cocoa" data-reveal="fade">
            <Stars size={14} />
            <span>{site.stats.happyClients} clientas felices</span>
          </div>
        </div>
      </section>
      <section className="bg-cream pb-[clamp(56px,6vw,110px)] pt-[clamp(32px,3.4vw,56px)]">
        <div className="container-x">
          <BookingWizard initialService={servicio} />
        </div>
      </section>
    </>
  )
}
