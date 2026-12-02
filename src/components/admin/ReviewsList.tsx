'use client'

import { useRouter } from 'next/navigation'
import type { Review } from '@/lib/data/reviews'
import { Stars } from '@/components/ui/Stars'
import { Trash } from '@/components/ui/Icons'
import { adminFetch } from './client'
import { cn } from '@/lib/cn'

const label = { pending: 'Pendiente', approved: 'Publicada', rejected: 'Rechazada' } as const
const tone = { pending: 'bg-gold/20 text-bronze-700', approved: 'bg-success/15 text-success', rejected: 'bg-danger/10 text-danger' } as const

export function ReviewsList({ reviews }: { reviews: Review[] }) {
  const router = useRouter()
  const setStatus = async (id: number, status: Review['status']) => {
    await adminFetch(`/api/admin/reviews/${id}`, { method: 'PATCH', json: { status } }).catch(() => null)
    router.refresh()
  }
  const remove = async (id: number) => {
    if (!window.confirm('¿Eliminar esta opinión?')) return
    await adminFetch(`/api/admin/reviews/${id}`, { method: 'DELETE' }).catch(() => null)
    router.refresh()
  }
  if (!reviews.length) return <div className="card-surface bg-cream-50/70 p-12 text-center text-taupe">No hay opiniones en esta vista.</div>
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {reviews.map((r) => (
        <li key={r.id} className="card-surface flex flex-col bg-cream-50/70 p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[0.9375rem] font-medium text-ink">{r.name}</p>
              <p className="text-xs text-taupe">
                {r.service ?? 'Sin servicio'} · {new Date(r.created_at).toLocaleDateString('es-UY')}
                {r.email ? ` · ${r.email}` : ''}
              </p>
            </div>
            <span className={cn('rounded-full px-2.5 py-1 text-[0.75rem] font-medium', tone[r.status])}>{label[r.status]}</span>
          </div>
          <Stars value={r.rating} className="mt-4" size={14} />
          <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-cocoa">“{r.text}”</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {r.status !== 'approved' && (
              <button type="button" onClick={() => setStatus(r.id, 'approved')} className="btn btn-primary btn-sm">
                Publicar
              </button>
            )}
            {r.status !== 'rejected' && (
              <button type="button" onClick={() => setStatus(r.id, 'rejected')} className="btn btn-outline btn-sm">
                {r.status === 'approved' ? 'Ocultar' : 'Rechazar'}
              </button>
            )}
            <button type="button" onClick={() => remove(r.id)} className="btn btn-outline btn-sm text-danger" aria-label="Eliminar">
              <Trash />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
