'use client'

import { useState } from 'react'
import type { Booking } from '@/lib/data/bookings'
import { BookingDrawer } from './BookingDrawer'
import { StatusBadge } from './StatusBadge'
import { formatShortDate, toHHMM } from '@/lib/time'

/** Lista compacta (ej. "Hoy" en el dashboard). */
export function BookingList({ bookings, empty }: { bookings: Booking[]; empty: string }) {
  const [selected, setSelected] = useState<Booking | null>(null)
  if (!bookings.length) return <p className="px-5 py-8 text-center text-sm text-taupe">{empty}</p>
  return (
    <>
      <ul className="divide-y divide-line-soft">
        {bookings.map((b) => (
          <li key={b.id}>
            <button type="button" onClick={() => setSelected(b)} className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition hover:bg-white/70">
              <span className="w-16 shrink-0 text-center">
                <span className="block font-serif text-xl tabular-nums text-ink">{toHHMM(b.start_min)}</span>
                <span className="block text-[0.6875rem] text-taupe">{formatShortDate(b.date)}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.9375rem] text-ink">{b.name}</span>
                <span className="block truncate text-[0.8125rem] text-taupe">{b.service_name}</span>
              </span>
              <StatusBadge status={b.status} />
            </button>
          </li>
        ))}
      </ul>
      {selected && <BookingDrawer booking={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
