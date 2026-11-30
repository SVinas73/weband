import { apiError, guard, json, readJson } from '@/lib/api'
import { bookingSchema, isHumanTiming } from '@/lib/validation'
import { BookingError, createBooking } from '@/lib/data/bookings'
import { emailBookingReceived, manageUrl } from '@/lib/email'
import { rateLimit } from '@/lib/security/rate-limit'
import { toHHMM } from '@/lib/time'

/** POST /api/bookings — crea una reserva desde el sitio. */
export async function POST(req: Request) {
  const blocked = await guard(req, { rate: [8, 10 * 60_000], bucket: 'booking' })
  if (blocked) return blocked
  const parsed = await readJson(req, bookingSchema)
  if ('error' in parsed) return parsed.error
  const d = parsed.data
  if (d.website || !isHumanTiming(d.startedAt, 4000)) return apiError('No pudimos procesar la solicitud', 400)

  // Límite adicional por email para evitar reservas masivas
  if (!rateLimit(`booking-email:${d.email}`, 4, 24 * 60 * 60_000).ok) {
    return apiError('Alcanzaste el máximo de reservas online por hoy. Escribinos y te ayudamos.', 429)
  }

  try {
    const { booking, token } = await createBooking({
      service: d.service,
      date: d.date,
      time: d.time,
      name: d.name,
      email: d.email,
      phone: d.phone,
      location: d.location,
      address: d.address,
      eventType: d.eventType,
      people: d.people,
      notes: d.notes,
    })
    void emailBookingReceived(booking, token)
    return json(
      {
        ok: true,
        booking: {
          code: booking.code,
          service: booking.service_name,
          date: booking.date,
          start: toHHMM(booking.start_min),
          end: toHHMM(booking.end_min),
          status: booking.status,
          name: booking.name,
          location: booking.location,
        },
        manageUrl: manageUrl(booking.code, token).replace(/^https?:\/\/[^/]+/, ''),
        token,
      },
      201,
    )
  } catch (e) {
    if (e instanceof BookingError) return apiError(e.message, e.status)
    console.error('[bookings:create]', e)
    return apiError('No pudimos registrar tu reserva. Intentá nuevamente.', 500)
  }
}
