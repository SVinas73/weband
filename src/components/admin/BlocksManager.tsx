'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { BlockRow } from '@/lib/data/blocks'
import { Trash } from '@/components/ui/Icons'
import { adminFetch } from './client'
import { formatLongDate, toHHMM } from '@/lib/time'

export function BlocksManager({ blocks, today }: { blocks: BlockRow[]; today: string }) {
  const router = useRouter()
  const [allDay, setAllDay] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    setBusy(true)
    setError(null)
    try {
      await adminFetch('/api/admin/blocks', {
        method: 'POST',
        json: {
          date: fd.get('date'),
          allDay,
          start: allDay ? undefined : fd.get('start'),
          end: allDay ? undefined : fd.get('end'),
          reason: fd.get('reason') || undefined,
        },
      })
      form.reset()
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id: number) => {
    await adminFetch(`/api/admin/blocks/${id}`, { method: 'DELETE' }).catch(() => null)
    router.refresh()
  }

  return (
    <section className="card-surface bg-cream-50/70 p-6">
      <h2 className="font-serif text-2xl text-ink">Días y horarios bloqueados</h2>
      <p className="mt-1 text-sm text-taupe">Vacaciones, feriados, eventos fuera del estudio o cualquier franja en la que no quieras recibir reservas.</p>
      <form onSubmit={add} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[160px_auto_1fr_1fr_1.4fr_auto] lg:items-end">
        <label className="block">
          <span className="field-label">Fecha</span>
          <input name="date" type="date" min={today} required className="field min-h-11 py-2" />
        </label>
        <label className="flex h-11 items-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={allDay} onChange={(e) => setAllDay(e.target.checked)} className="size-4 accent-bronze" /> Todo el día
        </label>
        <label className="block">
          <span className="field-label">Desde</span>
          <input name="start" type="time" step={900} disabled={allDay} required={!allDay} className="field min-h-11 py-2 disabled:opacity-40" />
        </label>
        <label className="block">
          <span className="field-label">Hasta</span>
          <input name="end" type="time" step={900} disabled={allDay} required={!allDay} className="field min-h-11 py-2 disabled:opacity-40" />
        </label>
        <label className="block">
          <span className="field-label">Motivo</span>
          <input name="reason" maxLength={120} placeholder="Opcional" className="field min-h-11 py-2" />
        </label>
        <button type="submit" disabled={busy} className="btn btn-primary btn-sm h-11">
          Bloquear
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-danger">{error}</p>}
      <ul className="mt-6 divide-y divide-line-soft">
        {blocks.map((b) => (
          <li key={b.id} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="text-[0.9375rem] text-ink">{formatLongDate(b.date)}</p>
              <p className="text-sm text-taupe">
                {b.start_min == null ? 'Todo el día' : `${toHHMM(b.start_min)} – ${toHHMM(b.end_min!)}`}
                {b.reason ? ` · ${b.reason}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(b.id)}
              className="grid size-9 place-items-center rounded-full text-taupe hover:bg-white hover:text-danger"
              aria-label="Eliminar bloqueo"
            >
              <Trash />
            </button>
          </li>
        ))}
        {!blocks.length && <li className="py-6 text-center text-sm text-taupe">No hay bloqueos programados.</li>}
      </ul>
    </section>
  )
}
