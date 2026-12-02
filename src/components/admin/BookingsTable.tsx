'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useState, useTransition, type FormEvent } from 'react'
import type { Booking } from '@/lib/data/bookings'
import { BOOKING_STATUSES, STATUS_LABEL } from '@/lib/availability-types'
import { BookingDrawer } from './BookingDrawer'
import { StatusBadge } from './StatusBadge'
import { formatShortDate, toHHMM } from '@/lib/time'

function toCsv(rows: Booking[]) {
  const head = [
    'Código',
    'Fecha',
    'Hora',
    'Fin',
    'Servicio',
    'Estado',
    'Nombre',
    'Teléfono',
    'Email',
    'Lugar',
    'Dirección',
    'Evento',
    'Personas',
    'Notas',
    'Notas internas',
    'Creada',
  ]
  // Neutraliza fórmulas (CSV injection) y escapa comillas.
  const cell = (v: unknown) => {
    let s = String(v ?? '')
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
    return `"${s.replace(/"/g, '""')}"`
  }
  const lines = rows.map((b) =>
    [
      b.code,
      b.date,
      toHHMM(b.start_min),
      toHHMM(b.end_min),
      b.service_name,
      STATUS_LABEL[b.status],
      b.name,
      b.phone,
      b.email,
      b.location,
      b.address,
      b.event_type,
      b.people,
      b.notes,
      b.admin_notes,
      b.created_at,
    ]
      .map(cell)
      .join(','),
  )
  return '﻿' + [head.map(cell).join(','), ...lines].join('\r\n')
}

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()
  const [pending, start] = useTransition()
  const [selected, setSelected] = useState<Booking | null>(null)

  const apply = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const p = new URLSearchParams()
    for (const k of ['status', 'from', 'to', 'q']) {
      const v = String(fd.get(k) ?? '')
      if (v) p.set(k, v)
    }
    start(() => router.replace(`${pathname}?${p.toString()}`))
  }

  const exportCsv = () => {
    const blob = new Blob([toCsv(bookings)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `reservas-andrea-garcia-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="card-surface overflow-hidden bg-cream-50/70">
      <form onSubmit={apply} className="grid gap-3 border-b border-line-soft p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto_auto]">
        <input
          name="q"
          defaultValue={sp.get('q') ?? ''}
          placeholder="Buscar nombre, email, teléfono o código"
          className="field min-h-11 py-2"
          aria-label="Buscar"
          maxLength={80}
        />
        <select name="status" defaultValue={sp.get('status') ?? 'all'} className="field min-h-11 py-2" aria-label="Estado">
          <option value="all">Todos los estados</option>
          <option value="active">Activas</option>
          {BOOKING_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <input name="from" type="date" defaultValue={sp.get('from') ?? ''} className="field min-h-11 py-2" aria-label="Desde" />
        <input name="to" type="date" defaultValue={sp.get('to') ?? ''} className="field min-h-11 py-2" aria-label="Hasta" />
        <button type="submit" className="btn btn-primary btn-sm" disabled={pending}>
          Filtrar
        </button>
        <button type="button" onClick={exportCsv} className="btn btn-outline btn-sm" disabled={!bookings.length}>
          Exportar CSV
        </button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-[0.875rem]">
          <thead className="text-[0.6875rem] uppercase tracking-[0.14em] text-taupe">
            <tr className="border-b border-line-soft">
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-3 py-3 font-medium">Clienta</th>
              <th className="px-3 py-3 font-medium">Servicio</th>
              <th className="px-3 py-3 font-medium">Lugar</th>
              <th className="px-3 py-3 font-medium">Código</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {bookings.map((b) => (
              <tr key={b.id} onClick={() => setSelected(b)} className="cursor-pointer transition hover:bg-white/70">
                <td className="px-5 py-3.5">
                  <span className="block text-ink">{formatShortDate(b.date)}</span>
                  <span className="block text-[0.7812rem] tabular-nums text-taupe">
                    {toHHMM(b.start_min)} – {toHHMM(b.end_min)}
                  </span>
                </td>
                <td className="px-3 py-3.5">
                  <button type="button" className="text-left text-ink hover:underline" onClick={() => setSelected(b)}>
                    {b.name}
                  </button>
                  <span className="block text-[0.7812rem] text-taupe">{b.phone}</span>
                </td>
                <td className="px-3 py-3.5 text-cocoa">{b.service_name}</td>
                <td className="px-3 py-3.5 text-cocoa">{b.location === 'domicilio' ? 'Domicilio' : 'Estudio'}</td>
                <td className="px-3 py-3.5 font-mono text-[0.7812rem] text-cocoa">{b.code}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={b.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!bookings.length && <p className="px-5 py-12 text-center text-taupe">No hay reservas con estos filtros.</p>}
      </div>
      {selected && <BookingDrawer booking={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
