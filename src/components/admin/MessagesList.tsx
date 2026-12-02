'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Message } from '@/lib/data/messages'
import { Mail, Trash, WhatsApp } from '@/components/ui/Icons'
import { adminFetch } from './client'
import { cn } from '@/lib/cn'

export function MessagesList({ messages }: { messages: Message[] }) {
  const router = useRouter()
  const [open, setOpen] = useState<number | null>(null)

  const setStatus = async (id: number, status: Message['status']) => {
    await adminFetch(`/api/admin/messages/${id}`, { method: 'PATCH', json: { status } }).catch(() => null)
    router.refresh()
  }
  const remove = async (id: number) => {
    if (!window.confirm('¿Eliminar este mensaje?')) return
    await adminFetch(`/api/admin/messages/${id}`, { method: 'DELETE' }).catch(() => null)
    router.refresh()
  }

  if (!messages.length) return <div className="card-surface bg-cream-50/70 p-12 text-center text-taupe">No hay mensajes.</div>

  return (
    <ul className="card-surface divide-y divide-line-soft overflow-hidden bg-cream-50/70">
      {messages.map((m) => {
        const isOpen = open === m.id
        return (
          <li key={m.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                setOpen(isOpen ? null : m.id)
                if (m.status === 'new') void setStatus(m.id, 'read')
              }}
              className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-white/70"
            >
              <span
                className={cn('size-2 shrink-0 rounded-full', m.status === 'new' ? 'bg-bronze' : 'bg-transparent')}
                aria-label={m.status === 'new' ? 'Nuevo' : undefined}
              />
              <span className="min-w-0 flex-1">
                <span className={cn('block truncate text-[0.9375rem]', m.status === 'new' ? 'font-medium text-ink' : 'text-cocoa')}>
                  {m.name} · <span className="text-taupe">{m.subject}</span>
                </span>
                <span className="block truncate text-[0.8125rem] text-taupe">{m.message}</span>
              </span>
              <span className="shrink-0 text-xs text-mist">{new Date(m.created_at).toLocaleDateString('es-UY', { day: 'numeric', month: 'short' })}</span>
            </button>
            {isOpen && (
              <div className="border-t border-line-soft bg-white/60 px-5 py-5 sm:pl-11">
                <p className="text-sm text-taupe">
                  {m.email}
                  {m.phone ? ` · ${m.phone}` : ''} · {new Date(m.created_at).toLocaleString('es-UY')}
                </p>
                <p className="mt-4 whitespace-pre-wrap text-[0.9375rem] leading-relaxed text-ink">{m.message}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="btn btn-primary btn-sm">
                    <Mail size={15} /> Responder
                  </a>
                  {m.phone && (
                    <a href={`https://wa.me/${m.phone.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      <WhatsApp size={15} /> WhatsApp
                    </a>
                  )}
                  {m.status !== 'archived' ? (
                    <button type="button" onClick={() => setStatus(m.id, 'archived')} className="btn btn-outline btn-sm">
                      Archivar
                    </button>
                  ) : (
                    <button type="button" onClick={() => setStatus(m.id, 'read')} className="btn btn-outline btn-sm">
                      Desarchivar
                    </button>
                  )}
                  <button type="button" onClick={() => setStatus(m.id, 'new')} className="btn btn-outline btn-sm">
                    Marcar no leído
                  </button>
                  <button type="button" onClick={() => remove(m.id)} className="btn btn-outline btn-sm text-danger" aria-label="Eliminar">
                    <Trash />
                  </button>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
