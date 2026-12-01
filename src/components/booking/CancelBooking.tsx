'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function CancelBooking({ code, token }: { code: string; token: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cancel = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(code)}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error ?? 'No pudimos cancelar la reserva')
      router.refresh()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error')
    } finally {
      setLoading(false)
      setConfirming(false)
    }
  }

  return (
    <div>
      {!confirming ? (
        <button type="button" onClick={() => setConfirming(true)} className="btn btn-outline btn-sm w-full border-danger/40 text-danger hover:border-danger">
          Cancelar reserva
        </button>
      ) : (
        <div className="rounded-2xl border border-danger/20 bg-danger/[0.05] p-5" role="alertdialog" aria-label="Confirmar cancelación">
          <p className="text-[0.9375rem] text-ink">¿Seguro que querés cancelar tu cita? Esta acción no se puede deshacer.</p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={cancel} disabled={loading} className="btn btn-sm bg-danger text-white hover:bg-danger/90">
              {loading ? 'Cancelando…' : 'Sí, cancelar'}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="btn btn-outline btn-sm">
              No, volver
            </button>
          </div>
        </div>
      )}
      {error && (
        <p className="mt-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
