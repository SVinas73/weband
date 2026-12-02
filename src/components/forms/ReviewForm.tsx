'use client'

import { useState, type FormEvent } from 'react'
import { Field, Honeypot } from './Field'
import { useJsonForm } from './useForm'
import { Star, Check, ArrowRight } from '@/components/ui/Icons'
import { services } from '@/content/services'
import { cn } from '@/lib/cn'

export function ReviewForm() {
  const { submit, status, errors, message, reset } = useJsonForm('/api/reviews')
  const [rating, setRating] = useState(5)
  const [hover, setHover] = useState<number | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const r = await submit({
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      service: String(fd.get('service') ?? '') || undefined,
      text: String(fd.get('text') ?? ''),
      rating,
      website: String(fd.get('website') ?? ''),
    })
    if (r.ok) e.currentTarget?.reset()
  }

  if (status === 'success') {
    return (
      <div className="card-surface p-10 text-center" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-bronze text-white">
          <Check size={22} />
        </span>
        <h3 className="mt-6 font-serif text-3xl text-ink">¡Gracias por tu opinión!</h3>
        <p className="mx-auto mt-3 max-w-sm text-cocoa">La revisaremos y se publicará en breve. Nos alegra mucho haberte acompañado.</p>
        <button type="button" onClick={reset} className="btn btn-outline btn-sm mt-8">
          Dejar otra opinión
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card-surface relative grid gap-5 p-[clamp(24px,2.6vw,min(max(44px,3.056vw),88px))]" noValidate>
      <Honeypot />
      <div>
        <span className="field-label" id="rating-label">
          Tu puntuación
        </span>
        <div className="flex gap-1" role="radiogroup" aria-labelledby="rating-label">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} estrella${n > 1 ? 's' : ''}`}
              onClick={() => setRating(n)}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(null)}
              className={cn('p-1 transition-transform hover:scale-110', (hover ?? rating) >= n ? 'text-gold' : 'text-line')}
            >
              <Star size={28} />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" name="r-name" error={errors.name}>
          <input id="r-name" name="name" className="field" autoComplete="name" required maxLength={60} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" name="r-email" error={errors.email} optional hint="No se publica.">
          <input id="r-email" name="email" type="email" className="field" autoComplete="email" maxLength={160} aria-invalid={!!errors.email} />
        </Field>
      </div>
      <Field label="Servicio" name="r-service" optional>
        <select id="r-service" name="service" className="field" defaultValue="">
          <option value="">Elegí un servicio</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Tu experiencia" name="r-text" error={errors.text}>
        <textarea
          id="r-text"
          name="text"
          className="field"
          required
          minLength={20}
          maxLength={800}
          aria-invalid={!!errors.text}
          placeholder="Contame cómo fue tu experiencia…"
        />
      </Field>
      {message && status === 'error' && (
        <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {message}
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Publicar opinión'} <ArrowRight size={15} className="btn-arrow" />
        </button>
      </div>
    </form>
  )
}
