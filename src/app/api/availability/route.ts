import { NextRequest } from 'next/server'
import { apiError, guard, json } from '@/lib/api'
import { BookingError, getMonthAvailability, getSlots } from '@/lib/data/bookings'
import { serviceSlugs } from '@/content/services'
import { isDateStr } from '@/lib/time'

/**
 * GET /api/availability?service=slug&month=YYYY-MM  → días con disponibilidad
 * GET /api/availability?service=slug&date=YYYY-MM-DD → horarios libres
 */
export async function GET(req: NextRequest) {
  const blocked = await guard(req, { rate: [120, 60_000], bucket: 'availability' })
  if (blocked) return blocked
  const sp = req.nextUrl.searchParams
  const service = sp.get('service') ?? ''
  if (!serviceSlugs.includes(service)) return apiError('Servicio inválido', 400)
  try {
    const date = sp.get('date')
    if (date) {
      if (!isDateStr(date)) return apiError('Fecha inválida', 400)
      return json({ ok: true, date, slots: await getSlots(service, date) })
    }
    const month = sp.get('month') ?? ''
    const m = /^(\d{4})-(\d{2})$/.exec(month)
    if (!m || Number(m[2]) < 1 || Number(m[2]) > 12) return apiError('Mes inválido', 400)
    return json({ ok: true, ...(await getMonthAvailability(service, Number(m[1]), Number(m[2]))) })
  } catch (e) {
    if (e instanceof BookingError) return apiError(e.message, e.status)
    console.error('[availability]', e)
    return apiError('No pudimos consultar la disponibilidad', 500)
  }
}
