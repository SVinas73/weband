'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Close, Plus } from '@/components/ui/Icons'
import { services } from '@/content/services'
import { formatDuration } from '@/content/site'
import { adminFetch } from './client'
import { Portal } from '@/components/ui/Portal'

export function NewBookingButton({ defaultDate }: { defaultDate?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-primary btn-sm">
        <Plus size={15} /> Nueva reserva
      </button>
      {open && <NewBookingDialog defaultDate={defaultDate} onClose={() => setOpen(false)} />}
    </>
  )
}

function NewBookingDialog({ onClose, defaultDate }: { onClose: () => void; defaultDate?: string }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [location, setLocation] = useState<'estudio' | 'domicilio'>('estudio')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setBusy(true)
    setError(null)
    try {
      await adminFetch('/api/admin/bookings', {
        method: 'POST',
        json: {
          service: fd.get('service'),
          date: fd.get('date'),
          time: fd.get('time'),
          name: fd.get('name'),
          email: fd.get('email') || '',
          phone: fd.get('phone'),
          location,
          address: fd.get('address') || undefined,
          notes: fd.get('notes') || undefined,
          people: Number(fd.get('people') || 1),
          status: fd.get('status'),
        },
      })
      router.refresh()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error')
      setBusy(false)
    }
  }

  return (
    <Portal>
      <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Nueva reserva">
        <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={onClose} />
        <form onSubmit={submit} className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-cream p-6 shadow-lift sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl text-ink">Nueva reserva</h2>
            <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full border border-line" aria-label="Cerrar">
              <Close size={18} />
            </button>
          </div>
          <p className="mt-1 text-sm text-taupe">Para reservas por teléfono o en persona. Se valida que el horario esté libre.</p>
          <div className="mt-6 grid gap-4">
            <div>
              <label className="field-label" htmlFor="nb-service">
                Servicio
              </label>
              <select id="nb-service" name="service" className="field" required>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} · {formatDuration(s.duration)}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="field-label" htmlFor="nb-date">
                  Fecha
                </label>
                <input id="nb-date" name="date" type="date" className="field" required defaultValue={defaultDate} />
              </div>
              <div>
                <label className="field-label" htmlFor="nb-time">
                  Hora
                </label>
                <input id="nb-time" name="time" type="time" step={900} className="field" required defaultValue="10:00" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="field-label" htmlFor="nb-name">
                  Nombre
                </label>
                <input id="nb-name" name="name" className="field" required maxLength={80} />
              </div>
              <div>
                <label className="field-label" htmlFor="nb-phone">
                  Teléfono
                </label>
                <input id="nb-phone" name="phone" type="tel" className="field" required maxLength={20} />
              </div>
            </div>
            <div className="grid grid-cols-[1fr_120px] gap-4">
              <div>
                <label className="field-label" htmlFor="nb-email">
                  Email <span className="normal-case tracking-normal text-mist">(opcional)</span>
                </label>
                <input id="nb-email" name="email" type="email" className="field" maxLength={160} />
              </div>
              <div>
                <label className="field-label" htmlFor="nb-people">
                  Personas
                </label>
                <input id="nb-people" name="people" type="number" min={1} max={12} defaultValue={1} className="field" />
              </div>
            </div>
            <div className="flex gap-2">
              {(['estudio', 'domicilio'] as const).map((l) => (
                <button key={l} type="button" onClick={() => setLocation(l)} className={`btn btn-sm flex-1 ${location === l ? 'btn-primary' : 'btn-outline'}`}>
                  {l === 'estudio' ? 'En el estudio' : 'A domicilio'}
                </button>
              ))}
            </div>
            {location === 'domicilio' && (
              <input name="address" className="field" placeholder="Dirección" required minLength={5} maxLength={200} aria-label="Dirección" />
            )}
            <textarea name="notes" className="field min-h-20" placeholder="Notas" maxLength={800} aria-label="Notas" />
            <div>
              <label className="field-label" htmlFor="nb-status">
                Estado
              </label>
              <select id="nb-status" name="status" className="field" defaultValue="confirmed">
                <option value="confirmed">Confirmada</option>
                <option value="pending">Pendiente</option>
              </select>
            </div>
          </div>
          {error && (
            <p className="mt-4 rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
              {error}
            </p>
          )}
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="btn btn-outline btn-sm">
              Cancelar
            </button>
            <button type="submit" disabled={busy} className="btn btn-primary btn-sm">
              {busy ? 'Guardando…' : 'Crear reserva'}
            </button>
          </div>
        </form>
      </div>
    </Portal>
  )
}
