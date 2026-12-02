'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Booking } from '@/lib/data/bookings'
import type { BlockRow } from '@/lib/data/blocks'
import type { AvailabilitySettings } from '@/lib/availability-types'
import { ChevronLeft, ChevronRight } from '@/components/ui/Icons'
import { BookingDrawer } from './BookingDrawer'
import { statusTone } from './StatusBadge'
import { addDays, toHHMM, toMin, weekday } from '@/lib/time'
import { cn } from '@/lib/cn'

const PX = 1.15 // px por minuto
const DAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

type Props = { weekStart: string; today: string; bookings: Booking[]; blocks: BlockRow[]; settings: AvailabilitySettings }

export function WeekAgenda({ weekStart, today, bookings, blocks, settings }: Props) {
  const [selected, setSelected] = useState<Booking | null>(null)
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const [startH, endH] = useMemo(() => {
    let lo = 24 * 60
    let hi = 0
    for (const ranges of Object.values(settings.weekly))
      for (const r of ranges) {
        lo = Math.min(lo, toMin(r.start))
        hi = Math.max(hi, toMin(r.end))
      }
    for (const b of bookings) {
      lo = Math.min(lo, b.start_min)
      hi = Math.max(hi, b.end_min)
    }
    if (lo >= hi) return [8, 21]
    return [Math.floor(lo / 60), Math.ceil(hi / 60)]
  }, [settings, bookings])

  const hours = Array.from({ length: endH - startH }, (_, i) => startH + i)
  const height = (endH - startH) * 60 * PX
  const fmt = new Intl.DateTimeFormat('es-UY', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  const range = `${fmt.format(new Date(`${days[0]}T12:00:00Z`))} – ${fmt.format(new Date(`${days[6]}T12:00:00Z`))}`

  return (
    <div className="card-surface overflow-hidden bg-cream-50/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
        <div className="flex items-center gap-2">
          <Link
            href={`/admin?semana=${addDays(weekStart, -7)}`}
            className="grid size-9 place-items-center rounded-full border border-line hover:bg-white"
            aria-label="Semana anterior"
          >
            <ChevronLeft size={15} />
          </Link>
          <Link
            href={`/admin?semana=${addDays(weekStart, 7)}`}
            className="grid size-9 place-items-center rounded-full border border-line hover:bg-white"
            aria-label="Semana siguiente"
          >
            <ChevronRight size={15} />
          </Link>
          <Link href="/admin" className="ml-1 rounded-full border border-line px-4 py-1.5 text-sm hover:bg-white">
            Hoy
          </Link>
          <p className="ml-3 font-serif text-xl capitalize text-ink">{range}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-[0.75rem] text-taupe">
          {(['pending', 'confirmed', 'completed', 'cancelled'] as const).map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className={cn('size-2.5 rounded-full border', statusTone[s].block)} />
              {{ pending: 'Pendiente', confirmed: 'Confirmada', completed: 'Completada', cancelled: 'Cancelada' }[s]}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[880px] grid-cols-[56px_repeat(7,minmax(0,1fr))]">
          <div className="border-b border-line-soft" />
          {days.map((d) => (
            <div key={d} className={cn('border-b border-l border-line-soft px-2 py-3 text-center', d === today && 'bg-blush/50')}>
              <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-taupe">{DAY[weekday(d)]}</p>
              <p
                className={cn('mx-auto mt-1 grid size-8 place-items-center rounded-full font-serif text-lg', d === today ? 'bg-bronze text-white' : 'text-ink')}
              >
                {Number(d.slice(8))}
              </p>
            </div>
          ))}

          <div className="relative" style={{ height }}>
            {hours.map((h) => (
              <span key={h} className="absolute right-2 -translate-y-1/2 text-[0.6875rem] tabular-nums text-mist" style={{ top: (h - startH) * 60 * PX }}>
                {h}:00
              </span>
            ))}
          </div>
          {days.map((d) => {
            const ranges = settings.weekly[String(weekday(d)) as keyof AvailabilitySettings['weekly']]
            const dayBlocks = blocks.filter((b) => b.date === d)
            const fullBlock = dayBlocks.some((b) => b.start_min == null)
            const dayBookings = bookings.filter((b) => b.date === d)
            return (
              <div key={d} className={cn('relative border-l border-line-soft', d === today && 'bg-blush/20')} style={{ height }}>
                {/* zona cerrada */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0_8px,rgb(227_212_199/0.45)_8px_9px)]" />
                {!fullBlock &&
                  ranges.map((r, i) => (
                    <div
                      key={i}
                      className="absolute inset-x-0 bg-cream-50"
                      style={{ top: (toMin(r.start) - startH * 60) * PX, height: (toMin(r.end) - toMin(r.start)) * PX }}
                    />
                  ))}
                {hours.map((h) => (
                  <div key={h} className="absolute inset-x-0 border-t border-line-soft/70" style={{ top: (h - startH) * 60 * PX }} />
                ))}
                {dayBlocks.map((b) =>
                  b.start_min == null ? (
                    <div key={b.id} className="absolute inset-x-1 top-2 rounded-lg bg-ink/80 px-2 py-1.5 text-[0.6875rem] text-cream">
                      Bloqueado{b.reason ? ` · ${b.reason}` : ''}
                    </div>
                  ) : (
                    <div
                      key={b.id}
                      className="absolute inset-x-1 overflow-hidden rounded-lg bg-[repeating-linear-gradient(135deg,rgb(42_30_23/0.12)_0_6px,rgb(42_30_23/0.04)_6px_12px)] px-2 py-1 text-[0.6875rem] text-cocoa"
                      style={{ top: (b.start_min - startH * 60) * PX, height: (b.end_min! - b.start_min) * PX }}
                    >
                      Bloqueo{b.reason ? ` · ${b.reason}` : ''}
                    </div>
                  ),
                )}
                {dayBookings.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelected(b)}
                    className={cn(
                      'absolute inset-x-1 overflow-hidden rounded-lg border px-2 py-1.5 text-left text-[0.7188rem] leading-tight shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition hover:z-10 hover:shadow-soft',
                      statusTone[b.status].block,
                    )}
                    style={{ top: (b.start_min - startH * 60) * PX + 1, height: Math.max((b.end_min - b.start_min) * PX - 2, 22) }}
                  >
                    <span className="block font-medium tabular-nums">
                      {toHHMM(b.start_min)} · {b.name}
                    </span>
                    <span className="block truncate opacity-80">{b.service_name}</span>
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>
      {selected && <BookingDrawer booking={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
