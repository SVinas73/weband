import 'server-only'
import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto'
import { db, type Row } from '../db'
import { env } from '../env'
import { computeSlots, type Block, type BusyBooking } from '../availability'
import { getAvailabilitySettings } from './settings'
import { addDays, daysBetween, monthDays, partsInTz, toHHMM, toMin } from '../time'
import { getService } from '@/content/services'
import type { BookingStatus } from '../availability-types'

export type Booking = {
  id: number
  code: string
  service_slug: string
  service_name: string
  date: string
  start_min: number
  end_min: number
  name: string
  email: string
  phone: string
  location: 'estudio' | 'domicilio'
  address: string | null
  event_type: string | null
  people: number
  notes: string | null
  status: BookingStatus
  admin_notes: string | null
  source: string
  created_at: string
  updated_at: string
  cancelled_at: string | null
  cancelled_by: string | null
}

const COLS = `id, code, service_slug, service_name, date, start_min, end_min, name, email, phone, location, address,
  event_type, people, notes, status, admin_notes, source, created_at, updated_at, cancelled_at, cancelled_by`

const toBooking = (r: Row) =>
  ({ ...r, id: Number(r.id), start_min: Number(r.start_min), end_min: Number(r.end_min), people: Number(r.people) }) as unknown as Booking

export class BookingError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message)
  }
}

const sha256 = (s: string) => createHash('sha256').update(s).digest('hex')
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const newCode = () => 'AG-' + Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('')

export function now() {
  return partsInTz(new Date(), env.timezone)
}

/* ── Disponibilidad pública ─────────────────────────────────────── */

async function busyAndBlocks(from: string, to: string) {
  const c = await db()
  const [b, k] = await Promise.all([
    c.execute({
      sql: "SELECT date, start_min, end_min FROM bookings WHERE date BETWEEN ? AND ? AND status IN ('pending','confirmed')",
      args: [from, to],
    }),
    c.execute({ sql: 'SELECT date, start_min, end_min FROM blocks WHERE date BETWEEN ? AND ?', args: [from, to] }),
  ])
  const busy = new Map<string, BusyBooking[]>()
  const blocks = new Map<string, Block[]>()
  for (const r of b.rows) {
    const d = String(r.date)
    busy.set(d, [...(busy.get(d) ?? []), { start_min: Number(r.start_min), end_min: Number(r.end_min) }])
  }
  for (const r of k.rows) {
    const d = String(r.date)
    blocks.set(d, [
      ...(blocks.get(d) ?? []),
      { start_min: r.start_min == null ? null : Number(r.start_min), end_min: r.end_min == null ? null : Number(r.end_min) },
    ])
  }
  return { busy, blocks }
}

export async function getSlots(serviceSlug: string, date: string) {
  const service = getService(serviceSlug)
  if (!service) throw new BookingError('Servicio inexistente', 404)
  const settings = await getAvailabilitySettings()
  const n = now()
  const { busy, blocks } = await busyAndBlocks(date, date)
  return computeSlots(date, service.duration, busy.get(date) ?? [], blocks.get(date) ?? [], { settings, today: n.date, nowMin: n.minutes })
}

export async function getMonthAvailability(serviceSlug: string, year: number, month: number) {
  const service = getService(serviceSlug)
  if (!service) throw new BookingError('Servicio inexistente', 404)
  const settings = await getAvailabilitySettings()
  const n = now()
  const days = monthDays(year, month)
  const { busy, blocks } = await busyAndBlocks(days[0], days[days.length - 1])
  const ctx = { settings, today: n.date, nowMin: n.minutes }
  return {
    today: n.date,
    maxDate: addDays(n.date, settings.maxAdvanceDays),
    days: days.map((date) => {
      const slots = computeSlots(date, service.duration, busy.get(date) ?? [], blocks.get(date) ?? [], ctx)
      return { date, available: slots.length > 0, count: slots.length }
    }),
  }
}

/* ── Crear reserva ──────────────────────────────────────────────── */

export type NewBooking = {
  service: string
  date: string
  time: string
  name: string
  email: string
  phone: string
  location: 'estudio' | 'domicilio'
  address?: string
  eventType?: string
  people: number
  notes?: string
}

export async function createBooking(input: NewBooking, opts: { source?: 'web' | 'admin'; skipNotice?: boolean; status?: BookingStatus } = {}) {
  const service = getService(input.service)
  if (!service) throw new BookingError('Servicio inexistente', 404)
  const settings = await getAvailabilitySettings()
  const start = toMin(input.time)
  const end = start + service.duration
  const c = await db()
  const token = randomBytes(32).toString('base64url')

  const tx = await c.transaction('write')
  try {
    // Re-verificación dentro de la transacción (evita doble reserva).
    const [b, k] = await Promise.all([
      tx.execute({ sql: "SELECT start_min, end_min FROM bookings WHERE date = ? AND status IN ('pending','confirmed')", args: [input.date] }),
      tx.execute({ sql: 'SELECT start_min, end_min FROM blocks WHERE date = ?', args: [input.date] }),
    ])
    const busy = b.rows.map((r) => ({ start_min: Number(r.start_min), end_min: Number(r.end_min) }))
    const blocks = k.rows.map((r) => ({
      start_min: r.start_min == null ? null : Number(r.start_min),
      end_min: r.end_min == null ? null : Number(r.end_min),
    }))
    const n = now()
    const ctxSettings = opts.skipNotice ? { ...settings, minNoticeHours: -100000, maxAdvanceDays: 3650 } : settings
    const slots = computeSlots(input.date, service.duration, busy, blocks, { settings: ctxSettings, today: opts.skipNotice ? input.date : n.date, nowMin: opts.skipNotice ? 0 : n.minutes })
    if (!slots.includes(toHHMM(start))) {
      throw new BookingError('Ese horario ya no está disponible. Elegí otro, por favor.', 409)
    }

    const status: BookingStatus = opts.status ?? (settings.autoConfirm ? 'confirmed' : 'pending')
    let code = newCode()
    for (let i = 0; i < 5; i++) {
      const exists = await tx.execute({ sql: 'SELECT 1 FROM bookings WHERE code = ?', args: [code] })
      if (!exists.rows.length) break
      code = newCode()
    }
    const r = await tx.execute({
      sql: `INSERT INTO bookings (code, token_hash, service_slug, service_name, date, start_min, end_min, name, email, phone,
            location, address, event_type, people, notes, status, source)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        code,
        sha256(token),
        service.slug,
        service.name,
        input.date,
        start,
        end,
        input.name,
        input.email,
        input.phone,
        input.location,
        input.location === 'domicilio' ? (input.address ?? null) : null,
        input.eventType || null,
        input.people,
        input.notes || null,
        status,
        opts.source ?? 'web',
      ],
    })
    await tx.commit()
    const booking = await getBookingById(Number(r.lastInsertRowid))
    return { booking: booking!, token }
  } finally {
    tx.close()
  }
}

/* ── Lectura ────────────────────────────────────────────────────── */

export async function getBookingById(id: number) {
  const c = await db()
  const r = await c.execute({ sql: `SELECT ${COLS} FROM bookings WHERE id = ?`, args: [id] })
  return r.rows[0] ? toBooking(r.rows[0]) : null
}

/** Busca por código y valida el token secreto (comparación en tiempo constante). */
export async function getBookingWithToken(code: string, token: string) {
  if (!/^(AG|WB)-[A-Z0-9]{6}$/.test(code) || token.length < 20 || token.length > 100) return null
  const c = await db()
  const r = await c.execute({ sql: `SELECT ${COLS}, token_hash FROM bookings WHERE code = ?`, args: [code] })
  const row = r.rows[0]
  if (!row) return null
  const a = Buffer.from(String(row.token_hash), 'hex')
  const b = Buffer.from(sha256(token), 'hex')
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  return toBooking(row)
}

export function canClientCancel(b: Booking, cancelWindowHours: number) {
  if (b.status !== 'pending' && b.status !== 'confirmed') return false
  const n = now()
  const minutesUntil = daysBetween(n.date, b.date) * 1440 + b.start_min - n.minutes
  return minutesUntil >= cancelWindowHours * 60
}

export async function cancelByClient(code: string, token: string) {
  const b = await getBookingWithToken(code, token)
  if (!b) throw new BookingError('Reserva no encontrada', 404)
  const settings = await getAvailabilitySettings()
  if (!canClientCancel(b, settings.cancelWindowHours)) {
    throw new BookingError(`Las cancelaciones online se permiten hasta ${settings.cancelWindowHours} h antes. Escribinos y te ayudamos.`, 409)
  }
  const c = await db()
  await c.execute({
    sql: "UPDATE bookings SET status = 'cancelled', cancelled_at = strftime('%Y-%m-%dT%H:%M:%fZ','now'), cancelled_by = 'client', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?",
    args: [b.id],
  })
  return (await getBookingById(b.id))!
}

/* ── Admin ──────────────────────────────────────────────────────── */

export type BookingFilter = { from?: string; to?: string; status?: BookingStatus | 'active' | 'all'; q?: string; limit?: number }

export async function listBookings(f: BookingFilter = {}) {
  const where: string[] = []
  const args: (string | number)[] = []
  if (f.from) {
    where.push('date >= ?')
    args.push(f.from)
  }
  if (f.to) {
    where.push('date <= ?')
    args.push(f.to)
  }
  if (f.status === 'active') where.push("status IN ('pending','confirmed')")
  else if (f.status && f.status !== 'all') {
    where.push('status = ?')
    args.push(f.status)
  }
  if (f.q) {
    where.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR code LIKE ?)')
    const like = `%${f.q.replace(/[%_]/g, '')}%`
    args.push(like, like, like, like)
  }
  const c = await db()
  const r = await c.execute({
    sql: `SELECT ${COLS} FROM bookings ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY date ASC, start_min ASC LIMIT ?`,
    args: [...args, Math.min(f.limit ?? 500, 2000)],
  })
  return r.rows.map(toBooking)
}

export async function updateBooking(id: number, patch: { status?: BookingStatus; adminNotes?: string | null }) {
  const sets: string[] = ["updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')"]
  const args: (string | number | null)[] = []
  if (patch.status) {
    sets.push('status = ?')
    args.push(patch.status)
    if (patch.status === 'cancelled') sets.push("cancelled_at = strftime('%Y-%m-%dT%H:%M:%fZ','now'), cancelled_by = 'admin'")
  }
  if (patch.adminNotes !== undefined) {
    sets.push('admin_notes = ?')
    args.push(patch.adminNotes)
  }
  const c = await db()
  await c.execute({ sql: `UPDATE bookings SET ${sets.join(', ')} WHERE id = ?`, args: [...args, id] })
  return getBookingById(id)
}

export async function deleteBooking(id: number) {
  const c = await db()
  await c.execute({ sql: 'DELETE FROM bookings WHERE id = ?', args: [id] })
}

export async function bookingStats() {
  const c = await db()
  const n = now()
  const r = await c.execute({
    sql: `SELECT
      SUM(CASE WHEN date = ? AND status IN ('pending','confirmed') THEN 1 ELSE 0 END) AS today,
      SUM(CASE WHEN status = 'pending' AND date >= ? THEN 1 ELSE 0 END) AS pending,
      SUM(CASE WHEN date >= ? AND status IN ('pending','confirmed') THEN 1 ELSE 0 END) AS upcoming,
      SUM(CASE WHEN substr(date,1,7) = ? AND status IN ('confirmed','completed') THEN 1 ELSE 0 END) AS month
      FROM bookings`,
    args: [n.date, n.date, n.date, n.date.slice(0, 7)],
  })
  const row = r.rows[0] ?? {}
  return {
    today: Number(row.today ?? 0),
    pending: Number(row.pending ?? 0),
    upcoming: Number(row.upcoming ?? 0),
    month: Number(row.month ?? 0),
  }
}
