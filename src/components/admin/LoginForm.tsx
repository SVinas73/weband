'use client'

import { useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight } from '@/components/ui/Icons'

export function LoginForm({ devHint }: { devHint?: { email: string; password: string } }) {
  const router = useRouter()
  const sp = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fd.get('email'), password: fd.get('password') }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error ?? 'No se pudo iniciar sesión')
      const next = sp.get('next')
      router.replace(next && next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" defaultValue={devHint?.email} />
      </div>
      <div>
        <label htmlFor="password" className="field-label">
          Contraseña
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      {error && (
        <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={loading}>
        {loading ? 'Ingresando…' : 'Ingresar'} <ArrowRight size={15} className="btn-arrow" />
      </button>
      {devHint && (
        <p className="rounded-xl border border-dashed border-bronze-300 bg-cream-50 px-4 py-3 text-[0.8125rem] leading-relaxed text-cocoa">
          <strong className="font-medium text-ink">Modo desarrollo:</strong> {devHint.email} / {devHint.password}
          <br />
          Configurá <code>ADMIN_EMAIL</code> y <code>ADMIN_PASSWORD_HASH</code> para producción.
        </p>
      )}
    </form>
  )
}
