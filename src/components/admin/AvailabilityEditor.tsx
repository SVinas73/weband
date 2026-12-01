'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { WEEKDAYS, type AvailabilitySettings, type TimeRange } from '@/lib/availability-types'
import { Plus, Trash } from '@/components/ui/Icons'
import { adminFetch } from './client'
import { cn } from '@/lib/cn'

type Day = keyof AvailabilitySettings['weekly']
const ORDER: Day[] = ['1', '2', '3', '4', '5', '6', '0']

export function AvailabilityEditor({ initial }: { initial: AvailabilitySettings }) {
  const router = useRouter()
  const [s, setS] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const dirty = JSON.stringify(s) !== JSON.stringify(initial)

  const setDay = (d: Day, ranges: TimeRange[]) => setS((x) => ({ ...x, weekly: { ...x.weekly, [d]: ranges } }))
  const num = (k: keyof AvailabilitySettings, v: string) => setS((x) => ({ ...x, [k]: Number(v) }))

  const save = async () => {
    setSaving(true)
    setMsg(null)
    try {
      await adminFetch('/api/admin/settings', { method: 'PUT', json: s })
      setMsg({ ok: true, text: 'Cambios guardados' })
      router.refresh()
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : 'Error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <section className="card-surface bg-cream-50/70 p-6">
        <h2 className="font-serif text-2xl text-ink">Horario semanal</h2>
        <p className="mt-1 text-sm text-taupe">
          Definí en qué franjas se pueden reservar turnos online. Podés agregar varias franjas por día (ej. cortar al mediodía).
        </p>
        <ul className="mt-6 divide-y divide-line-soft">
          {ORDER.map((d) => {
            const ranges = s.weekly[d]
            const open = ranges.length > 0
            return (
              <li key={d} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start">
                <label className="flex w-40 shrink-0 items-center gap-3 pt-2">
                  <span className="relative inline-flex">
                    <input
                      type="checkbox"
                      checked={open}
                      onChange={(e) => setDay(d, e.target.checked ? [{ start: '09:00', end: '19:00' }] : [])}
                      className="peer sr-only"
                    />
                    <span className="h-6 w-11 rounded-full bg-line transition peer-checked:bg-bronze peer-focus-visible:ring-2 peer-focus-visible:ring-bronze" />
                    <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                  </span>
                  <span className={cn('text-[0.9375rem]', open ? 'text-ink' : 'text-mist')}>{WEEKDAYS[Number(d)]}</span>
                </label>
                <div className="flex flex-1 flex-col gap-2">
                  {!open && <p className="pt-2 text-sm text-mist">Cerrado</p>}
                  {ranges.map((r, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="time"
                        step={900}
                        value={r.start}
                        onChange={(e) =>
                          setDay(
                            d,
                            ranges.map((x, j) => (j === i ? { ...x, start: e.target.value } : x)),
                          )
                        }
                        className="field min-h-10 w-32 py-1.5"
                        aria-label={`${WEEKDAYS[Number(d)]} inicio franja ${i + 1}`}
                      />
                      <span className="text-taupe">a</span>
                      <input
                        type="time"
                        step={900}
                        value={r.end}
                        onChange={(e) =>
                          setDay(
                            d,
                            ranges.map((x, j) => (j === i ? { ...x, end: e.target.value } : x)),
                          )
                        }
                        className="field min-h-10 w-32 py-1.5"
                        aria-label={`${WEEKDAYS[Number(d)]} fin franja ${i + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDay(
                            d,
                            ranges.filter((_, j) => j !== i),
                          )
                        }
                        className="grid size-9 place-items-center rounded-full text-taupe hover:bg-white hover:text-danger"
                        aria-label="Quitar franja"
                      >
                        <Trash />
                      </button>
                    </div>
                  ))}
                  {open && ranges.length < 4 && (
                    <button
                      type="button"
                      onClick={() => setDay(d, [...ranges, { start: '15:00', end: '19:00' }])}
                      className="inline-flex w-fit items-center gap-1.5 text-sm text-bronze-700 hover:underline"
                    >
                      <Plus size={13} /> Agregar franja
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="card-surface bg-cream-50/70 p-6">
        <h2 className="font-serif text-2xl text-ink">Reglas de reserva</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="field-label">Intervalo entre turnos</span>
            <select className="field" value={s.slotInterval} onChange={(e) => num('slotInterval', e.target.value)}>
              {[10, 15, 20, 30, 45, 60].map((n) => (
                <option key={n} value={n}>
                  Cada {n} min
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="field-label">Margen entre clientas (min)</span>
            <input type="number" min={0} max={120} className="field" value={s.bufferMin} onChange={(e) => num('bufferMin', e.target.value)} />
          </label>
          <label className="block">
            <span className="field-label">Turnos en simultáneo</span>
            <input type="number" min={1} max={20} className="field" value={s.capacity} onChange={(e) => num('capacity', e.target.value)} />
          </label>
          <label className="block">
            <span className="field-label">Anticipación mínima (horas)</span>
            <input type="number" min={0} max={720} className="field" value={s.minNoticeHours} onChange={(e) => num('minNoticeHours', e.target.value)} />
          </label>
          <label className="block">
            <span className="field-label">Reservas hasta (días)</span>
            <input type="number" min={1} max={730} className="field" value={s.maxAdvanceDays} onChange={(e) => num('maxAdvanceDays', e.target.value)} />
          </label>
          <label className="block">
            <span className="field-label">Cancelación online hasta (h antes)</span>
            <input type="number" min={0} max={336} className="field" value={s.cancelWindowHours} onChange={(e) => num('cancelWindowHours', e.target.value)} />
          </label>
        </div>
        <label className="mt-6 flex items-center gap-3 text-[0.9375rem] text-ink">
          <input
            type="checkbox"
            checked={s.autoConfirm}
            onChange={(e) => setS((x) => ({ ...x, autoConfirm: e.target.checked }))}
            className="size-4 accent-bronze"
          />
          Confirmar automáticamente las reservas web
        </label>
      </section>

      <div className="sticky bottom-4 z-10 flex items-center justify-end gap-4 rounded-2xl border border-line-soft bg-cream/90 p-3 shadow-soft backdrop-blur">
        {msg && <p className={cn('text-sm', msg.ok ? 'text-success' : 'text-danger')}>{msg.text}</p>}
        <button type="button" onClick={() => setS(initial)} disabled={!dirty || saving} className="btn btn-outline btn-sm">
          Descartar
        </button>
        <button type="button" onClick={save} disabled={!dirty || saving} className="btn btn-primary btn-sm">
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </div>
  )
}
