import { NextRequest } from 'next/server'
import { apiError, guard } from '@/lib/api'
import { getBookingWithToken } from '@/lib/data/bookings'
import { buildIcs } from '@/lib/ics'
import { env } from '@/lib/env'
import { site } from '@/content/site'

/** GET /api/bookings/:code/ics?t=token — descarga el evento para el calendario. */
export async function GET(req: NextRequest, ctx: RouteContext<'/api/bookings/[code]/ics'>) {
  const blocked = await guard(req, { rate: [30, 60_000], bucket: 'ics' })
  if (blocked) return blocked
  const { code } = await ctx.params
  const b = await getBookingWithToken(code, req.nextUrl.searchParams.get('t') ?? '')
  if (!b) return apiError('Reserva no encontrada', 404)
  const ics = buildIcs({
    uid: `${b.code}@andreagarcia`,
    date: b.date,
    start: b.start_min,
    end: b.end_min,
    tz: env.timezone,
    title: `${b.service_name} · ${site.fullName}`,
    description: `Reserva ${b.code}. Ante cualquier cambio escribinos al ${site.contact.phoneDisplay}.`,
    location: b.location === 'domicilio' && b.address ? b.address : `${site.contact.address}, ${site.contact.city}`,
  })
  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="andrea-garcia-${b.code}.ics"`,
      'Cache-Control': 'no-store',
    },
  })
}
