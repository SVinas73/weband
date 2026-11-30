'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type FieldErrors = Record<string, string>

/** Envío JSON con manejo de errores por campo, anti-spam y estados. */
export function useJsonForm<T extends Record<string, unknown>>(url: string) {
  const startedAt = useRef(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState<string | null>(null)

  const submit = useCallback(
    async (data: T) => {
      setStatus('sending')
      setErrors({})
      setMessage(null)
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, startedAt: startedAt.current }),
        })
        const body = await res.json().catch(() => ({}))
        if (!res.ok || body.ok === false) {
          setErrors(body.fields ?? {})
          setMessage(body.error ?? 'Ocurrió un error. Intentá nuevamente.')
          setStatus('error')
          return { ok: false as const, body }
        }
        setStatus('success')
        return { ok: true as const, body }
      } catch {
        setMessage('No hay conexión. Revisá tu internet e intentá nuevamente.')
        setStatus('error')
        return { ok: false as const, body: null }
      }
    },
    [url],
  )

  const reset = () => {
    setStatus('idle')
    setErrors({})
    setMessage(null)
    startedAt.current = Date.now()
  }

  return { submit, status, errors, message, reset }
}
