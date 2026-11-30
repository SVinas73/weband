import type { Metadata } from 'next'
import Link from 'next/link'
import { canClientCancel, getBookingWithToken } from '@/lib/data/bookings'
import { getAvailabilitySettings } from '@/lib/data/settings'
import { CancelBooking } from '@/components/booking/CancelBooking'
import { ArrowRight, Calendar, Clock, MapPin, WhatsApp } from '@/components/ui/Icons'
import { Media } from '@/components/ui/Media'
import { getService } from '@/content/services'
import { site, whatsappLink } from '@/content/site'
import { STATUS_LABEL } from '@/lib/availability-types'
import { formatLongDate, toHHMM } from '@/lib/time'
import { googleCalendarUrl } from '@/lib/ics'
import { env } from '@/lib/env'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Mi reserva',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

const tone: Record<string, string> = {
  pending: 'bg-gold/20 text-bronze-700',
  confirmed: 'bg-success/15 text-success',
  completed: 'bg-ink/10 text-ink',
  cancelled: 'bg-danger/10 text-danger',
  no_show: 'bg-danger/10 text-danger',
}

export default async function ReservaPage({ params, searchParams }: PageProps<'/reserva/[code]'>) {
  const { code } = await params
  const sp = await searchParams
  const token = typeof sp.t === 'string' ? sp.t : ''
  const b = await getBookingWithToken(decodeURIComponent(code).toUpperCase(), token)

  if (!b) {
    return (
      <section className="grid min-h-[80vh] place-items-center bg-blush px-6 pt-[var(--header-h)] text-center">
        <div className="max-w-md">
          <p className="eyebrow">Mi reserva</p>
          <h1 className="h-section mt-4 text-ink">No encontramos esta reserva</h1>
          <p className="mt-4 text-cocoa">Revisá que el enlace esté completo (lo encontrás en el email de confirmación) o escribinos y te ayudamos.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={whatsappLink('¡Hola! Necesito ayuda con mi reserva.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <WhatsApp size={16} /> Escribinos
            </a>
            <Link href="/reservar" className="btn btn-outline btn-sm">
              Nueva reserva
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const settings = await getAvailabilitySettings()
  const service = getService(b.service_slug)
  const cancellable = canClientCancel(b, settings.cancelWindowHours)
  const active = b.status === 'pending' || b.status === 'confirmed'
  const location = b.location === 'domicilio' && b.address ? b.address : `${site.contact.address}, ${site.contact.city}`
  const gcal = googleCalendarUrl({
    date: b.date,
    start: b.start_min,
    end: b.end_min,
    tz: env.timezone,
    title: `${b.service_name} · ${site.fullName}`,
    details: `Reserva ${b.code}`,
    location,
  })

  return (
    <section className="grain relative bg-blush pb-24 pt-[calc(var(--header-h)+clamp(32px,4vw,64px))]">
      <div className="container-x max-w-4xl">
        <p className="eyebrow">Mi reserva</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="h-page text-ink">
            Hola, <em className="font-[300] italic">{b.name.split(' ')[0]}</em>
          </h1>
          <span className={cn('rounded-full px-4 py-1.5 text-sm font-medium', tone[b.status])}>{STATUS_LABEL[b.status]}</span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <div className="card-surface overflow-hidden bg-cream-50/80">
            {service && (
              <div className="relative aspect-[16/7]">
                <Media slot={service.image} sizes="(min-width: 768px) 520px, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <p className="absolute bottom-4 left-6 font-serif text-3xl text-white">{b.service_name}</p>
              </div>
            )}
            <ul className="divide-y divide-line-soft px-6 text-[15.5px]">
              <li className="flex items-center gap-3 py-4">
                <span className="w-28 text-xs uppercase tracking-[0.16em] text-taupe">Código</span>
                <span className="font-serif text-xl tracking-wide text-ink">{b.code}</span>
              </li>
              <li className="flex items-center gap-3 py-4">
                <Calendar size={17} className="text-bronze" />
                <span className="text-ink">{formatLongDate(b.date)}</span>
              </li>
              <li className="flex items-center gap-3 py-4">
                <Clock size={17} className="text-bronze" />
                <span className="text-ink">
                  {toHHMM(b.start_min)} – {toHHMM(b.end_min)} h
                </span>
              </li>
              <li className="flex items-center gap-3 py-4">
                <MapPin size={17} className="text-bronze" />
                <span className="text-ink">{b.location === 'domicilio' ? `A domicilio · ${b.address ?? ''}` : `En el estudio · ${site.contact.address}`}</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            {active && (
              <div className="card-surface space-y-3 p-6">
                <h2 className="font-serif text-2xl text-ink">Agendala</h2>
                <a href={`/api/bookings/${encodeURIComponent(b.code)}/ics?t=${encodeURIComponent(token)}`} className="btn btn-outline btn-sm w-full">
                  <Calendar size={16} /> Descargar .ics
                </a>
                <a href={gcal} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm w-full">
                  Google Calendar
                </a>
              </div>
            )}
            <div className="card-surface space-y-3 p-6">
              <h2 className="font-serif text-2xl text-ink">¿Necesitás un cambio?</h2>
              <p className="text-sm leading-relaxed text-cocoa">
                {active
                  ? cancellable
                    ? `Podés cancelar online hasta ${settings.cancelWindowHours} h antes. Para cambiar de horario, escribinos.`
                    : `Faltan menos de ${settings.cancelWindowHours} h para tu cita: escribinos para cualquier cambio.`
                  : 'Esta reserva ya no está activa.'}
              </p>
              <a
                href={whatsappLink(`¡Hola! Quisiera hacer un cambio en mi reserva ${b.code}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm w-full"
              >
                <WhatsApp size={16} /> Escribir por WhatsApp
              </a>
              {cancellable && <CancelBooking code={b.code} token={token} />}
              {!active && (
                <Link href="/reservar" className="btn btn-outline btn-sm w-full">
                  Hacer una nueva reserva <ArrowRight size={14} className="btn-arrow" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
