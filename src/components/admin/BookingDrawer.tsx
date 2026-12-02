'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Booking } from '@/lib/data/bookings'
import { STATUS_LABEL, type BookingStatus } from '@/lib/availability-types'
import { Close, Mail, Phone, Trash, WhatsApp } from '@/components/ui/Icons'
import { StatusBadge } from './StatusBadge'
import { adminFetch } from './client'
import { Portal } from '@/components/ui/Portal'
import { formatLongDate, toHHMM } from '@/lib/time'
import { cn } from '@/lib/cn'

const ACTIONS: { status: BookingStatus; label: string; cls: string }[] = [
  { status: 'confirmed', label: 'Confirmar', cls: 'btn-primary' },
  { status: 'completed', label: 'Completada', cls: 'btn-outline' },
  { status: 'no_show', label: 'No asistió', cls: 'btn-outline' },
  { status: 'cancelled', label: 'Cancelar', cls: 'btn-outline text-danger' },
  { status: 'pending', label: 'Volver a pendiente', cls: 'btn-outline' },
]

export function BookingDrawer({ booking, onClose }: { booking: Booking; onClose: () => void }) {
  const router = useRouter()
  const [notes, setNotes] = useState(booking.admin_notes ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const patch = async (body: { status?: BookingStatus; adminNotes?: string | null }) => {
    setBusy(true)
    setError(null)
    try {
      await adminFetch(`/api/admin/bookings/${booking.id}`, { method: 'PATCH', json: body })
      router.refresh()
      if (body.status) onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error')
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    setBusy(true)
    try {
      await adminFetch(`/api/admin/bookings/${booking.id}`, { method: 'DELETE' })
      router.refresh()
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error')
      setBusy(false)
    }
  }

  const phone = booking.phone.replace(/[^\d]/g, '')
  const rows: [string, string | null][] = [
    ['Servicio', booking.service_name],
    ['Fecha', formatLongDate(booking.date)],
    ['Horario', `${toHHMM(booking.start_min)} – ${toHHMM(booking.end_min)} h`],
    ['Lugar', booking.location === 'domicilio' ? `A domicilio · ${booking.address ?? ''}` : 'En el estudio'],
    ['Evento', booking.event_type],
    ['Personas', booking.people > 1 ? String(booking.people) : null],
    ['Notas de la clienta', booking.notes],
    ['Origen', booking.source === 'admin' ? 'Cargada desde el panel' : 'Reserva web'],
    ['Creada', new Date(booking.created_at).toLocaleString('es-UY')],
  ]

  return (
    <Portal>
      <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Reserva ${booking.code}`}>
        <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] [animation:fade-in_.3s_ease]" onClick={onClose} />
        <div className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-cream shadow-lift [animation:fade-in_.3s_ease]">
          <div className="flex items-start justify-between gap-4 border-b border-line-soft p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-taupe">{booking.code}</p>
              <h2 className="mt-1 font-serif text-3xl text-ink">{booking.name}</h2>
              <StatusBadge status={booking.status} className="mt-3" />
            </div>
            <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full border border-line" aria-label="Cerrar">
              <Close size={18} />
            </button>
          </div>
          <div className="flex gap-2 border-b border-line-soft px-6 py-4">
            <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm flex-1">
              <WhatsApp size={15} /> WhatsApp
            </a>
            <a href={`tel:${booking.phone}`} className="btn btn-outline btn-sm" aria-label="Llamar">
              <Phone size={15} />
            </a>
            {!booking.email.endsWith('.local') && (
              <a href={`mailto:${booking.email}`} className="btn btn-outline btn-sm" aria-label="Enviar email">
                <Mail size={15} />
              </a>
            )}
          </div>
          <dl className="divide-y divide-line-soft px-6">
            <div className="py-3">
              <dt className="text-xs uppercase tracking-[0.14em] text-taupe">Contacto</dt>
              <dd className="mt-1 text-[0.9375rem] text-ink">
                {booking.phone}
                {!booking.email.endsWith('.local') && <span className="block text-cocoa">{booking.email}</span>}
              </dd>
            </div>
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="py-3">
                  <dt className="text-xs uppercase tracking-[0.14em] text-taupe">{k}</dt>
                  <dd className="mt-1 whitespace-pre-wrap text-[0.9375rem] text-ink">{v}</dd>
                </div>
              ))}
          </dl>
          <div className="space-y-3 px-6 py-5">
            <label htmlFor="admin-notes" className="field-label">
              Notas internas
            </label>
            <textarea
              id="admin-notes"
              className="field min-h-24"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={1000}
              placeholder="Solo visible para el equipo"
            />
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={busy || notes === (booking.admin_notes ?? '')}
              onClick={() => patch({ adminNotes: notes || null })}
            >
              Guardar notas
            </button>
          </div>
          <div className="mt-auto space-y-3 border-t border-line-soft p-6">
            <p className="field-label">Cambiar estado</p>
            <div className="grid grid-cols-2 gap-2">
              {ACTIONS.filter((a) => a.status !== booking.status).map((a) => (
                <button
                  key={a.status}
                  type="button"
                  disabled={busy}
                  onClick={() => patch({ status: a.status })}
                  className={cn('btn btn-sm', a.cls)}
                  title={STATUS_LABEL[a.status]}
                >
                  {a.label}
                </button>
              ))}
            </div>
            {error && (
              <p className="text-sm text-danger" role="alert">
                {error}
              </p>
            )}
            {!confirmDelete ? (
              <button type="button" onClick={() => setConfirmDelete(true)} className="inline-flex items-center gap-2 pt-2 text-sm text-danger hover:underline">
                <Trash /> Eliminar definitivamente
              </button>
            ) : (
              <div className="flex items-center gap-2 pt-2 text-sm">
                <span className="text-danger">¿Eliminar la reserva?</span>
                <button type="button" onClick={remove} disabled={busy} className="rounded-full bg-danger px-3 py-1 text-white">
                  Sí, eliminar
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="rounded-full border border-line px-3 py-1">
                  No
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Portal>
  )
}
