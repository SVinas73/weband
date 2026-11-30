import { apiError, guard, idParam, json, readJson } from '@/lib/api'
import { deleteBooking, getBookingById, updateBooking } from '@/lib/data/bookings'
import { adminBookingPatch } from '@/lib/validation'
import { emailBookingStatus } from '@/lib/email'

export async function PATCH(req: Request, ctx: RouteContext<'/api/admin/bookings/[id]'>) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const id = idParam((await ctx.params).id)
  if (!id) return apiError('ID inválido')
  const parsed = await readJson(req, adminBookingPatch)
  if ('error' in parsed) return parsed.error
  const before = await getBookingById(id)
  if (!before) return apiError('Reserva no encontrada', 404)
  const after = await updateBooking(id, parsed.data)
  if (after && parsed.data.status && parsed.data.status !== before.status) void emailBookingStatus(after)
  return json({ ok: true, booking: after })
}

export async function DELETE(req: Request, ctx: RouteContext<'/api/admin/bookings/[id]'>) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const id = idParam((await ctx.params).id)
  if (!id) return apiError('ID inválido')
  await deleteBooking(id)
  return json({ ok: true })
}
