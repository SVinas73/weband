import { NextRequest } from 'next/server'
import { apiError, guard, json, readJson } from '@/lib/api'
import { BookingError, createBooking, listBookings } from '@/lib/data/bookings'
import { adminBookingCreate } from '@/lib/validation'
import { BOOKING_STATUSES, type BookingStatus } from '@/lib/availability-types'
import { isDateStr } from '@/lib/time'

export async function GET(req: NextRequest) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const sp = req.nextUrl.searchParams
  const from = sp.get('from') ?? undefined
  const to = sp.get('to') ?? undefined
  if ((from && !isDateStr(from)) || (to && !isDateStr(to))) return apiError('Fecha inválida')
  const s = sp.get('status') ?? 'all'
  const status = (['all', 'active', ...BOOKING_STATUSES] as string[]).includes(s) ? (s as BookingStatus | 'all' | 'active') : 'all'
  const q = (sp.get('q') ?? '').slice(0, 80) || undefined
  return json({ ok: true, bookings: await listBookings({ from, to, status, q }) })
}

/** Alta manual desde el panel (ej. reservas por teléfono). */
export async function POST(req: Request) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const parsed = await readJson(req, adminBookingCreate)
  if ('error' in parsed) return parsed.error
  const { status, ...d } = parsed.data
  try {
    const { booking } = await createBooking(d, { source: 'admin', skipNotice: true, status })
    return json({ ok: true, booking }, 201)
  } catch (e) {
    if (e instanceof BookingError) return apiError(e.message, e.status)
    console.error('[admin:bookings:create]', e)
    return apiError('No se pudo crear la reserva', 500)
  }
}
