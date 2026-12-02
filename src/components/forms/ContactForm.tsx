'use client'

import type { FormEvent } from 'react'
import Link from 'next/link'
import { Field, Honeypot } from './Field'
import { useJsonForm } from './useForm'
import { ArrowRight, Check } from '@/components/ui/Icons'

const subjects = ['Consulta general', 'Novias', 'Eventos y grupos', 'Servicio a domicilio', 'Otro']

export function ContactForm() {
  const { submit, status, errors, message, reset } = useJsonForm('/api/contact')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const r = await submit({
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      subject: String(fd.get('subject') ?? ''),
      message: String(fd.get('message') ?? ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') ?? ''),
    })
    if (r.ok) form.reset()
  }

  if (status === 'success') {
    return (
      <div className="card-surface flex min-h-[420px] flex-col items-center justify-center p-10 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-full bg-bronze text-white">
          <Check size={22} />
        </span>
        <h3 className="mt-6 font-serif text-3xl text-ink">¡Mensaje enviado!</h3>
        <p className="mx-auto mt-3 max-w-sm text-cocoa">Gracias por escribirme. Te respondo dentro de las próximas 24 horas hábiles.</p>
        <button type="button" onClick={reset} className="btn btn-outline btn-sm mt-8">
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card-surface relative grid gap-5 p-[clamp(24px,2.6vw,min(max(44px,3.056vw),88px))]" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" name="c-name" error={errors.name}>
          <input id="c-name" name="name" className="field" autoComplete="name" required maxLength={80} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" name="c-email" error={errors.email}>
          <input id="c-email" name="email" type="email" className="field" autoComplete="email" required maxLength={160} aria-invalid={!!errors.email} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Teléfono" name="c-phone" error={errors.phone} optional>
          <input id="c-phone" name="phone" type="tel" className="field" autoComplete="tel" maxLength={20} aria-invalid={!!errors.phone} />
        </Field>
        <Field label="Motivo" name="c-subject" error={errors.subject}>
          <select id="c-subject" name="subject" className="field" defaultValue="Consulta general" aria-invalid={!!errors.subject}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Mensaje" name="c-message" error={errors.message}>
        <textarea
          id="c-message"
          name="message"
          className="field"
          required
          minLength={10}
          maxLength={2000}
          placeholder="Contame sobre tu evento, fecha, cantidad de personas…"
          aria-invalid={!!errors.message}
        />
      </Field>
      <label className="flex items-start gap-3 text-sm text-cocoa">
        <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-bronze" required />
        <span>
          Acepto que se usen mis datos para responder esta consulta, según la{' '}
          <Link href="/politica-de-privacidad" className="underline underline-offset-2 hover:text-ink">
            política de privacidad
          </Link>
          .
        </span>
      </label>
      {errors.consent && <p className="field-error -mt-3">{errors.consent}</p>}
      {message && status === 'error' && (
        <p className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {message}
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'} <ArrowRight size={15} className="btn-arrow" />
        </button>
      </div>
    </form>
  )
}
