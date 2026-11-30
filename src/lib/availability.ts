import { addDays, daysBetween, toHHMM, toMin, weekday } from './time'
import type { AvailabilitySettings } from './availability-types'

export type BusyBooking = { start_min: number; end_min: number }
export type Block = { start_min: number | null; end_min: number | null }

type Ctx = {
  settings: AvailabilitySettings
  today: string
  nowMin: number
}

/** ¿La fecha está dentro de la ventana reservable? */
export function dateInWindow(date: string, ctx: Ctx) {
  const diff = daysBetween(ctx.today, date)
  return diff >= 0 && diff <= ctx.settings.maxAdvanceDays
}

/**
 * Calcula los horarios de inicio disponibles para una fecha y duración.
 * Pura y determinística: recibe reservas y bloqueos de ese día.
 */
export function computeSlots(date: string, duration: number, busy: BusyBooking[], blocks: Block[], ctx: Ctx): string[] {
  const { settings } = ctx
  if (!dateInWindow(date, ctx)) return []
  if (blocks.some((b) => b.start_min == null)) return [] // día completo bloqueado

  const ranges = settings.weekly[String(weekday(date)) as keyof AvailabilitySettings['weekly']] ?? []
  const dayOffset = daysBetween(ctx.today, date) * 1440
  const earliest = ctx.nowMin + settings.minNoticeHours * 60
  const buf = settings.bufferMin
  const out: string[] = []

  for (const r of ranges) {
    const rs = toMin(r.start)
    const re = toMin(r.end)
    for (let s = rs; s + duration <= re; s += settings.slotInterval) {
      if (dayOffset + s < earliest) continue
      const e = s + duration
      const blocked = blocks.some((b) => b.start_min != null && b.end_min != null && s < b.end_min && b.start_min < e)
      if (blocked) continue
      const overlapping = busy.filter((b) => s < b.end_min + buf && b.start_min < e + buf).length
      if (overlapping >= settings.capacity) continue
      out.push(toHHMM(s))
    }
  }
  return out
}

export function nextDates(from: string, n: number) {
  return Array.from({ length: n }, (_, i) => addDays(from, i))
}
