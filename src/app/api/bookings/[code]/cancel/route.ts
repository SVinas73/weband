import { apiError, guard, json, readJson } from '@/lib/api'
import { cancelSchema } from '@/lib/validation'
import { BookingError, cancelByClient } from '@/lib/data/bookings'
import { emailBookingStatus } from '@/lib/email'

/** POST /api/bookings/:code/cancel { token } — la clienta cancela su reserva. */
export async function POST(req: Request, ctx: RouteContext<'/api/bookings/[code]/cancel'>) {
  const blocked = await guard(req, { rate: [10, 10 * 60_000], bucket: 'booking-cancel' })
  if (blocked) return blocked
  const { code } = await ctx.params
  const parsed = await readJson(req, cancelSchema)
  if ('error' in parsed) return parsed.error
  try {
    const b = await cancelByClient(code, parsed.data.token)
    void emailBookingStatus(b)
    return json({ ok: true, status: b.status })
  } catch (e) {
    if (e instanceof BookingError) return apiError(e.message, e.status)
    console.error('[bookings:cancel]', e)
    return apiError('No pudimos cancelar la reserva', 500)
  }
}
