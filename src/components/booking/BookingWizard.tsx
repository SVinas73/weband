'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Media } from '@/components/ui/Media'
import { BrandMark } from '@/components/ui/Logo'
import { ArrowLeft, ArrowRight, Calendar as CalIcon, Check, Clock, MapPin, User, WhatsApp, serviceIcons } from '@/components/ui/Icons'
import { Field, Honeypot } from '@/components/forms/Field'
import { Calendar, type DayInfo } from './Calendar'
import { services, getService } from '@/content/services'
import { formatDuration, formatPrice, site, whatsappLink } from '@/content/site'
import { formatLongDate } from '@/lib/time'
import { cn } from '@/lib/cn'
import { gsap, prefersReducedMotion } from '@/components/motion/gsap'
import { scrollToTarget } from '@/components/motion/SmoothScroll'

type Step = 1 | 2 | 3 | 4
type Details = {
  name: string
  email: string
  phone: string
  location: 'estudio' | 'domicilio'
  address: string
  eventType: string
  people: number
  notes: string
  acceptPolicy: boolean
}
type Result = {
  booking: { code: string; service: string; date: string; start: string; end: string; status: string; name: string; location: string }
  manageUrl: string
  token: string
}

const STEPS = ['Servicio', 'Fecha y hora', 'Tus datos', 'Confirmación'] as const
const EVENT_TYPES = ['Casamiento', 'Fiesta de 15', 'Graduación', 'Fiesta / Gala', 'Sesión de fotos', 'Otro']

const emptyDetails: Details = { name: '', email: '', phone: '', location: 'estudio', address: '', eventType: '', people: 1, notes: '', acceptPolicy: false }

export function BookingWizard({ initialService }: { initialService?: string }) {
  const preset = initialService && getService(initialService) ? initialService : null
  const [step, setStep] = useState<Step>(preset ? 2 : 1)
  const [serviceSlug, setServiceSlug] = useState<string | null>(preset)
  const service = serviceSlug ? getService(serviceSlug) : undefined

  const now = new Date()
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() + 1 })
  const [monthData, setMonthData] = useState<{ key: string; days: DayInfo[] } | null>(null)
  const [bounds, setBounds] = useState<{ today: string; maxDate: string } | null>(null)
  const monthKey = serviceSlug ? `${serviceSlug}|${ym.y}-${String(ym.m).padStart(2, '0')}` : null
  const days = monthData && monthData.key === monthKey ? monthData.days : null
  const loadingDays = step === 2 && !!monthKey && !days
  const [date, setDate] = useState<string | null>(null)
  const [slots, setSlots] = useState<string[] | null>(null)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [time, setTime] = useState<string | null>(null)

  const [details, setDetails] = useState<Details>(emptyDetails)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>(null)
  const startedAt = useRef(0)
  const panel = useRef<HTMLDivElement>(null)
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  // Animación entre pasos
  useEffect(() => {
    if (!panel.current || prefersReducedMotion()) return
    gsap.fromTo(panel.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out' })
  }, [step, result])

  const go = useCallback((s: Step) => {
    setStep(s)
    setNotice(null)
    if (top.current) scrollToTarget(top.current)
  }, [])

  // Disponibilidad del mes (si el primer mes no tiene turnos, avanza solo al siguiente)
  const autoAdvanced = useRef(false)
  useEffect(() => {
    if (step !== 2 || !serviceSlug || !monthKey) return
    const ctrl = new AbortController()
    fetch(`/api/availability?service=${encodeURIComponent(serviceSlug)}&month=${monthKey.split('|')[1]}`, { signal: ctrl.signal })
      .then(async (res) => {
        const body = await res.json()
        if (!res.ok) throw new Error(body.error)
        setBounds({ today: body.today, maxDate: body.maxDate })
        const list = body.days as DayInfo[]
        if (!autoAdvanced.current) {
          autoAdvanced.current = true
          if (list.length && !list.some((d) => d.available)) {
            setYm(({ y, m }) => (m === 12 ? { y: y + 1, m: 1 } : { y, m: m + 1 }))
            return
          }
        }
        setMonthData({ key: monthKey, days: list })
      })
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return
        setNotice('No pudimos cargar la disponibilidad. Reintentá en unos segundos.')
        setMonthData({ key: monthKey, days: [] })
      })
    return () => ctrl.abort()
  }, [step, serviceSlug, monthKey])

  const loadSlots = useCallback(async (slug: string, d: string) => {
    setLoadingSlots(true)
    setSlots(null)
    try {
      const res = await fetch(`/api/availability?service=${encodeURIComponent(slug)}&date=${d}`)
      const body = await res.json()
      if (!res.ok) throw new Error(body.error)
      setSlots(body.slots)
    } catch {
      setSlots([])
      setNotice('No pudimos cargar los horarios. Reintentá en unos segundos.')
    } finally {
      setLoadingSlots(false)
    }
  }, [])

  const pickService = (slug: string) => {
    if (slug !== serviceSlug) {
      setServiceSlug(slug)
      setDate(null)
      setTime(null)
      setSlots(null)
      autoAdvanced.current = false
    }
    window.setTimeout(() => go(2), 220)
  }

  const pickDate = (d: string) => {
    setDate(d)
    setTime(null)
    if (serviceSlug) void loadSlots(serviceSlug, d)
  }

  const groupedSlots = useMemo(() => {
    const g: Record<'Mañana' | 'Tarde' | 'Noche', string[]> = { Mañana: [], Tarde: [], Noche: [] }
    for (const s of slots ?? []) {
      const h = Number(s.slice(0, 2))
      g[h < 13 ? 'Mañana' : h < 19 ? 'Tarde' : 'Noche'].push(s)
    }
    return g
  }, [slots])

  const ymKey = (y: number, m: number) => y * 12 + m
  const canPrev = bounds ? ymKey(ym.y, ym.m) > ymKey(Number(bounds.today.slice(0, 4)), Number(bounds.today.slice(5, 7))) : false
  const canNext = bounds ? ymKey(ym.y, ym.m) < ymKey(Number(bounds.maxDate.slice(0, 4)), Number(bounds.maxDate.slice(5, 7))) : true

  const set = <K extends keyof Details>(k: K, v: Details[K]) => {
    setDetails((d) => ({ ...d, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }

  const validateDetails = () => {
    const e: Record<string, string> = {}
    if (details.name.trim().length < 2) e.name = 'Ingresá tu nombre'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email.trim())) e.email = 'Email inválido'
    if (!/^\+?[\d\s()-]{7,20}$/.test(details.phone.trim())) e.phone = 'Teléfono inválido'
    if (details.location === 'domicilio' && details.address.trim().length < 5) e.address = 'Indicá la dirección'
    if (!details.acceptPolicy) e.acceptPolicy = 'Tenés que aceptar la política de cancelación'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onDetails = (ev: FormEvent) => {
    ev.preventDefault()
    if (validateDetails()) go(4)
  }

  const confirm = async (honeypot: string) => {
    if (!service || !date || !time) return
    setSubmitting(true)
    setNotice(null)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: service.slug,
          date,
          time,
          ...details,
          address: details.location === 'domicilio' ? details.address : undefined,
          eventType: details.eventType || undefined,
          notes: details.notes || undefined,
          website: honeypot,
          startedAt: startedAt.current,
        }),
      })
      const body = await res.json().catch(() => ({}))
      if (res.status === 409) {
        setTime(null)
        void loadSlots(service.slug, date)
        go(2)
        setNotice(body.error ?? 'Ese horario se acaba de ocupar. Elegí otro, por favor.')
        return
      }
      if (!res.ok) {
        if (body.fields) {
          setErrors(body.fields)
          go(3)
        }
        setNotice(body.error ?? 'No pudimos registrar tu reserva. Intentá nuevamente.')
        return
      }
      setResult(body as Result)
      if (top.current) scrollToTarget(top.current)
    } catch {
      setNotice('No hay conexión. Revisá tu internet e intentá nuevamente.')
    } finally {
      setSubmitting(false)
    }
  }

  /* ── Éxito ─────────────────────────────────────────────── */
  if (result) return <Success result={result} serviceSlug={serviceSlug!} topRef={top} panelRef={panel} />

  return (
    <div ref={top} className="scroll-mt-28">
      {/* Indicador de pasos */}
      <ol className="mb-[clamp(28px,3vw,min(max(48px,3.333vw),96px))] grid grid-cols-4 gap-2 sm:gap-4" aria-label="Pasos de la reserva">
        {STEPS.map((label, i) => {
          const n = (i + 1) as Step
          const done = step > n
          const current = step === n
          const reachable = n < step
          return (
            <li key={label}>
              <button
                type="button"
                disabled={!reachable}
                onClick={() => reachable && go(n)}
                aria-current={current ? 'step' : undefined}
                className="group w-full text-left disabled:cursor-default"
              >
                <span className="relative block h-[2px] overflow-hidden rounded-full bg-line">
                  <span
                    className={cn(
                      'absolute inset-0 origin-left bg-bronze transition-transform duration-700 ease-[var(--ease-luxe)]',
                      done || current ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </span>
                <span className="mt-3 flex items-center gap-2">
                  <span
                    className={cn(
                      'grid size-6 shrink-0 place-items-center rounded-full border text-[0.6875rem] transition-colors duration-500',
                      done ? 'border-bronze bg-bronze text-white' : current ? 'border-ink text-ink' : 'border-line text-mist',
                    )}
                  >
                    {done ? <Check size={11} /> : n}
                  </span>
                  <span className={cn('hidden text-[0.8125rem] sm:inline', current ? 'text-ink' : done ? 'text-cocoa group-hover:text-ink' : 'text-mist')}>
                    {label}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="-mt-3 mb-8 text-[0.8125rem] text-taupe sm:hidden" aria-live="polite">
        Paso {step} de 4 · <span className="text-ink">{STEPS[step - 1]}</span>
      </p>

      {notice && (
        <div className="mb-6 rounded-2xl border border-danger/20 bg-danger/[0.06] px-5 py-4 text-[0.9375rem] text-danger" role="alert">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 gap-[clamp(24px,3vw,min(max(56px,3.889vw),112px))] lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
        <div ref={panel}>
          {/* Paso 1 — Servicio */}
          {step === 1 && (
            <section aria-labelledby="s1">
              <h2 id="s1" className="h-section text-ink">
                ¿Qué servicio querés reservar?
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2" role="radiogroup" aria-labelledby="s1">
                {services.map((s) => {
                  const Icon = serviceIcons[s.icon]
                  const sel = s.slug === serviceSlug
                  return (
                    <li key={s.slug}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={sel}
                        onClick={() => pickService(s.slug)}
                        className={cn(
                          'group flex w-full items-stretch gap-4 overflow-hidden rounded-[20px] border bg-cream-50/80 p-2.5 text-left transition-[border-color,box-shadow,transform,background-color] duration-500 hover:-translate-y-0.5 hover:bg-white hover:shadow-soft',
                          sel ? 'border-bronze ring-4 ring-bronze/10' : 'border-line-soft',
                        )}
                      >
                        <span className="relative w-[34%] shrink-0 overflow-hidden rounded-[14px]">
                          <Media
                            slot={s.image}
                            sizes="(min-width: 1440px) 12vw, 180px"
                            imgClassName="transition-transform duration-[1.2s] group-hover:scale-105"
                          />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col py-2 pr-2">
                          <span className="flex items-start justify-between gap-2">
                            <span className="font-serif text-[1.3125rem] leading-tight text-ink">{s.name}</span>
                            <span
                              className={cn(
                                'grid size-6 shrink-0 place-items-center rounded-full border transition-colors',
                                sel ? 'border-bronze bg-bronze text-white' : 'border-line text-transparent',
                              )}
                            >
                              <Check size={11} />
                            </span>
                          </span>
                          <span className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-taupe">{s.tagline}</span>
                          <span className="mt-auto flex items-center gap-4 pt-4 text-[0.8125rem] text-cocoa">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock size={14} className="text-bronze" /> {formatDuration(s.duration)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Icon size={15} className="text-bronze" /> {formatPrice(s.price)}
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {/* Paso 2 — Fecha y hora */}
          {step === 2 && service && (
            <section aria-labelledby="s2">
              <h2 id="s2" className="h-section text-ink">
                Elegí fecha y horario
              </h2>
              <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
                <div className="card-surface p-[clamp(18px,2vw,min(max(32px,2.222vw),64px))]">
                  <Calendar
                    year={ym.y}
                    month={ym.m}
                    days={days}
                    today={bounds?.today ?? null}
                    selected={date}
                    loading={loadingDays}
                    canPrev={canPrev}
                    canNext={canNext}
                    onPrev={() => setYm(({ y, m }) => (m === 1 ? { y: y - 1, m: 12 } : { y, m: m - 1 }))}
                    onNext={() => setYm(({ y, m }) => (m === 12 ? { y: y + 1, m: 1 } : { y, m: m + 1 }))}
                    onSelect={pickDate}
                  />
                </div>
                <div>
                  {!date ? (
                    <div className="grid h-full min-h-[240px] place-items-center rounded-[22px] border border-dashed border-line p-8 text-center">
                      <div>
                        <CalIcon size={30} className="mx-auto text-bronze-300" />
                        <p className="mt-4 text-cocoa">Seleccioná un día disponible para ver los horarios.</p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-taupe">Horarios para</p>
                      <p className="mt-1 font-serif text-2xl text-ink">{formatLongDate(date)}</p>
                      {loadingSlots && (
                        <div className="mt-6 grid grid-cols-3 gap-2">
                          {Array.from({ length: 9 }, (_, i) => (
                            <span key={i} className="h-12 animate-pulse rounded-full bg-sand/60" />
                          ))}
                        </div>
                      )}
                      {slots && slots.length === 0 && <p className="mt-6 text-cocoa">No quedan horarios este día. Probá con otra fecha.</p>}
                      {slots && slots.length > 0 && (
                        <div className="mt-6 space-y-6" role="radiogroup" aria-label="Horarios disponibles">
                          {(Object.keys(groupedSlots) as (keyof typeof groupedSlots)[]).map((k) =>
                            groupedSlots[k].length ? (
                              <div key={k}>
                                <p className="mb-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-taupe">{k}</p>
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 xl:grid-cols-3">
                                  {groupedSlots[k].map((s) => (
                                    <button
                                      key={s}
                                      type="button"
                                      role="radio"
                                      aria-checked={time === s}
                                      onClick={() => setTime(s)}
                                      className={cn(
                                        'h-12 rounded-full border text-[0.9375rem] tabular-nums transition-[background-color,border-color,color,transform] duration-300',
                                        time === s
                                          ? 'scale-[1.03] border-bronze bg-bronze text-white shadow-[0_10px_24px_-12px_rgb(111_79_54/0.9)]'
                                          : 'border-line bg-cream-50 text-ink hover:border-bronze-300 hover:bg-white',
                                      )}
                                    >
                                      {s}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ) : null,
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-10 flex items-center justify-between gap-4">
                <button type="button" onClick={() => go(1)} className="btn btn-outline btn-sm">
                  <ArrowLeft size={14} /> Cambiar servicio
                </button>
                <button type="button" onClick={() => go(3)} disabled={!date || !time} className="btn btn-primary">
                  Continuar <ArrowRight size={15} className="btn-arrow" />
                </button>
              </div>
            </section>
          )}

          {/* Paso 3 — Datos */}
          {step === 3 && (
            <section aria-labelledby="s3">
              <h2 id="s3" className="h-section text-ink">
                Contame sobre vos
              </h2>
              <form onSubmit={onDetails} className="card-surface mt-8 grid gap-5 p-[clamp(20px,2.4vw,min(max(40px,2.778vw),80px))]" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Nombre y apellido" name="b-name" error={errors.name}>
                    <input
                      id="b-name"
                      className="field"
                      autoComplete="name"
                      value={details.name}
                      onChange={(e) => set('name', e.target.value)}
                      maxLength={80}
                      aria-invalid={!!errors.name}
                      required
                    />
                  </Field>
                  <Field label="Teléfono / WhatsApp" name="b-phone" error={errors.phone}>
                    <input
                      id="b-phone"
                      type="tel"
                      className="field"
                      autoComplete="tel"
                      value={details.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      maxLength={20}
                      aria-invalid={!!errors.phone}
                      placeholder="+598 99 123 456"
                      required
                    />
                  </Field>
                </div>
                <Field label="Email" name="b-email" error={errors.email} hint="Te enviamos la confirmación y el link para gestionar tu reserva.">
                  <input
                    id="b-email"
                    type="email"
                    className="field"
                    autoComplete="email"
                    value={details.email}
                    onChange={(e) => set('email', e.target.value)}
                    maxLength={160}
                    aria-invalid={!!errors.email}
                    required
                  />
                </Field>

                <fieldset>
                  <legend className="field-label">Lugar del servicio</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        ['estudio', 'En el estudio', site.contact.address],
                        ['domicilio', 'A domicilio', 'Casa, hotel o salón (recargo según zona)'],
                      ] as const
                    ).map(([v, l, d]) => (
                      <label
                        key={v}
                        className={cn(
                          'flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors duration-300',
                          details.location === v ? 'border-bronze bg-white ring-4 ring-bronze/10' : 'border-line bg-cream-50/60 hover:border-bronze-300',
                        )}
                      >
                        <input
                          type="radio"
                          name="location"
                          value={v}
                          checked={details.location === v}
                          onChange={() => set('location', v)}
                          className="sr-only"
                        />
                        <span className="text-[0.9375rem] text-ink">{l}</span>
                        <span className="mt-1 text-[0.7812rem] leading-snug text-taupe">{d}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {details.location === 'domicilio' && (
                  <Field label="Dirección del servicio" name="b-address" error={errors.address}>
                    <input
                      id="b-address"
                      className="field"
                      autoComplete="street-address"
                      value={details.address}
                      onChange={(e) => set('address', e.target.value)}
                      maxLength={200}
                      aria-invalid={!!errors.address}
                    />
                  </Field>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Tipo de evento" name="b-event" optional>
                    <select id="b-event" className="field" value={details.eventType} onChange={(e) => set('eventType', e.target.value)}>
                      <option value="">Seleccioná</option>
                      {EVENT_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Cantidad de personas" name="b-people">
                    <div className="flex h-[52px] items-center justify-between rounded-[14px] border border-line bg-white/55 px-2">
                      <button
                        type="button"
                        onClick={() => set('people', Math.max(1, details.people - 1))}
                        className="grid size-9 place-items-center rounded-full text-xl text-ink hover:bg-blush"
                        aria-label="Restar persona"
                      >
                        −
                      </button>
                      <output id="b-people" className="tabular-nums text-ink" aria-live="polite">
                        {details.people}
                      </output>
                      <button
                        type="button"
                        onClick={() => set('people', Math.min(12, details.people + 1))}
                        className="grid size-9 place-items-center rounded-full text-xl text-ink hover:bg-blush"
                        aria-label="Sumar persona"
                      >
                        +
                      </button>
                    </div>
                  </Field>
                </div>
                <Field label="Notas" name="b-notes" optional hint="Referencias, alergias, estilo del vestido, horario de la ceremonia…">
                  <textarea id="b-notes" className="field" value={details.notes} onChange={(e) => set('notes', e.target.value)} maxLength={800} />
                </Field>
                <label className="flex items-start gap-3 text-sm text-cocoa">
                  <input
                    type="checkbox"
                    checked={details.acceptPolicy}
                    onChange={(e) => set('acceptPolicy', e.target.checked)}
                    className="mt-0.5 size-4 accent-bronze"
                  />
                  <span>
                    Acepto la política de cancelación (sin costo hasta 24 h antes) y los{' '}
                    <Link href="/terminos-y-condiciones" target="_blank" className="underline underline-offset-2 hover:text-ink">
                      términos y condiciones
                    </Link>
                    .
                  </span>
                </label>
                {errors.acceptPolicy && <p className="field-error -mt-3">{errors.acceptPolicy}</p>}
                <div className="mt-2 flex items-center justify-between gap-4">
                  <button type="button" onClick={() => go(2)} className="btn btn-outline btn-sm">
                    <ArrowLeft size={14} /> Volver
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Revisar reserva <ArrowRight size={15} className="btn-arrow" />
                  </button>
                </div>
              </form>
            </section>
          )}

          {/* Paso 4 — Confirmación */}
          {step === 4 && service && date && time && (
            <section aria-labelledby="s4">
              <h2 id="s4" className="h-section text-ink">
                Revisá y confirmá
              </h2>
              <form
                className="card-surface relative mt-8 p-[clamp(20px,2.4vw,min(max(40px,2.778vw),80px))]"
                onSubmit={(e) => {
                  e.preventDefault()
                  void confirm(String(new FormData(e.currentTarget).get('website') ?? ''))
                }}
              >
                <Honeypot />
                <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {[
                    ['Servicio', service.name],
                    ['Fecha', formatLongDate(date)],
                    ['Horario', `${time} h · ${formatDuration(service.duration)}`],
                    ['Lugar', details.location === 'domicilio' ? `A domicilio — ${details.address}` : `Estudio — ${site.contact.address}`],
                    ['Nombre', details.name],
                    ['Contacto', `${details.phone} · ${details.email}`],
                    ...(details.eventType
                      ? [['Evento', `${details.eventType}${details.people > 1 ? ` · ${details.people} personas` : ''}`]]
                      : details.people > 1
                        ? [['Personas', String(details.people)]]
                        : []),
                    ...(details.notes ? [['Notas', details.notes]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="border-b border-line-soft pb-4">
                      <dt className="text-xs uppercase tracking-[0.16em] text-taupe">{k}</dt>
                      <dd className="mt-1.5 break-words text-[0.9688rem] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[0.875rem] leading-relaxed text-taupe">
                  Precio de referencia: <strong className="font-medium text-ink">desde {formatPrice(service.price)}</strong>. El valor final se confirma según
                  el look y el traslado.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <button type="button" onClick={() => go(3)} className="btn btn-outline btn-sm">
                    <ArrowLeft size={14} /> Editar datos
                  </button>
                  <button type="submit" className="btn btn-primary min-w-[220px]" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Confirmando…
                      </>
                    ) : (
                      <>
                        Confirmar reserva <ArrowRight size={15} className="btn-arrow" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>

        {/* Resumen lateral */}
        <aside className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:h-fit" aria-label="Resumen de la reserva">
          <div className="overflow-hidden rounded-[24px] border border-line-soft bg-cream-50/80 shadow-soft">
            <div className="relative aspect-[16/10]">
              {service ? (
                <>
                  <Media slot={service.image} sizes="(min-width: 1440px) 27vw, 400px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-white/75">Tu reserva</p>
                    <p className="mt-1 font-serif text-2xl">{service.name}</p>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(80%_80%_at_50%_40%,#f6eee7_0%,#efe3da_60%,#e8d9cd_100%)] text-center">
                  <BrandMark px={120} className="size-[92px] shadow-[0_14px_36px_-20px_rgb(111_79_54/0.7)]" />
                  <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-taupe">Tu reserva</p>
                  <p className="-mt-1.5 font-serif text-xl text-ink">Elegí un servicio</p>
                </div>
              )}
            </div>
            <ul className="divide-y divide-line-soft px-5 text-[0.9062rem]">
              <li className="flex items-center gap-3 py-4">
                <CalIcon size={17} className="text-bronze" />
                <span className={date ? 'text-ink' : 'text-mist'}>{date ? formatLongDate(date) : 'Fecha a elegir'}</span>
              </li>
              <li className="flex items-center gap-3 py-4">
                <Clock size={17} className="text-bronze" />
                <span className={time ? 'text-ink' : 'text-mist'}>{time ? `${time} h` : 'Horario a elegir'}</span>
                {service && <span className="ml-auto text-taupe">{formatDuration(service.duration)}</span>}
              </li>
              <li className="flex items-center gap-3 py-4">
                <MapPin size={17} className="text-bronze" />
                <span className="text-ink">{details.location === 'domicilio' ? 'A domicilio' : 'En el estudio'}</span>
              </li>
              {details.name && (
                <li className="flex items-center gap-3 py-4">
                  <User size={17} className="text-bronze" />
                  <span className="truncate text-ink">{details.name}</span>
                </li>
              )}
              <li className="flex items-center justify-between py-4">
                <span className="text-taupe">Desde</span>
                <span className="font-serif text-2xl text-ink">{service ? formatPrice(service.price) : '—'}</span>
              </li>
            </ul>
          </div>
          <a
            href={whatsappLink('¡Hola Andrea! Necesito ayuda con una reserva.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center gap-3 rounded-2xl border border-line-soft bg-cream-50/60 p-4 text-sm text-cocoa transition hover:bg-white"
          >
            <WhatsApp size={20} className="text-bronze" />
            <span>
              ¿Necesitás ayuda? <span className="text-ink underline underline-offset-2">Escribime por WhatsApp</span>
            </span>
          </a>
        </aside>
      </div>
    </div>
  )
}

function Success({
  result,
  serviceSlug,
  topRef,
  panelRef,
}: {
  result: Result
  serviceSlug: string
  topRef: React.RefObject<HTMLDivElement | null>
  panelRef: React.RefObject<HTMLDivElement | null>
}) {
  const b = result.booking
  const service = getService(serviceSlug)
  const icsUrl = `/api/bookings/${encodeURIComponent(b.code)}/ics?t=${encodeURIComponent(result.token)}`
  const confirmed = b.status === 'confirmed'
  const check = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!check.current || prefersReducedMotion()) return
    const paths = check.current.querySelectorAll('path, circle')
    gsap.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.25, ease: 'power3.inOut' })
  }, [])

  return (
    <div ref={topRef} className="scroll-mt-28">
      <div ref={panelRef} className="mx-auto max-w-3xl text-center">
        <svg ref={check} viewBox="0 0 80 80" className="mx-auto size-24 text-bronze" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <circle cx="40" cy="40" r="37" pathLength={1} strokeDasharray="1" />
          <path d="m25 41 10 10 20-22" pathLength={1} strokeDasharray="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="eyebrow mt-8">{confirmed ? 'Reserva confirmada' : 'Solicitud recibida'}</p>
        <h2 className="h-page mt-4 text-ink">¡Gracias, {b.name.split(' ')[0]}!</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-cocoa">
          {confirmed ? 'Tu cita está confirmada. Te enviamos los detalles por email.' : 'Recibí tu reserva y te confirmo a la brevedad por email o WhatsApp.'}
        </p>

        <div className="card-surface mx-auto mt-10 max-w-xl overflow-hidden text-left">
          <div className="flex items-center justify-between gap-4 border-b border-line-soft bg-blush/50 px-6 py-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-taupe">Código de reserva</p>
              <p className="mt-1 font-serif text-3xl tracking-wide text-ink">{b.code}</p>
            </div>
            <span className={cn('rounded-full px-3 py-1 text-xs font-medium', confirmed ? 'bg-success/15 text-success' : 'bg-gold/20 text-bronze-700')}>
              {confirmed ? 'Confirmada' : 'Pendiente'}
            </span>
          </div>
          <dl className="grid gap-4 px-6 py-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Servicio</dt>
              <dd className="mt-1 text-ink">{b.service}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-taupe">Fecha y hora</dt>
              <dd className="mt-1 text-ink">
                {formatLongDate(b.date)} · {b.start} h
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={icsUrl} className="btn btn-outline btn-sm">
            <CalIcon size={16} /> Agregar al calendario
          </a>
          <Link href={result.manageUrl} className="btn btn-outline btn-sm">
            Ver / gestionar reserva
          </Link>
          <a
            href={whatsappLink(
              `¡Hola! Acabo de reservar ${service?.name ?? b.service} para el ${formatLongDate(b.date)} a las ${b.start} h. Código ${b.code}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <WhatsApp size={16} /> Avisar por WhatsApp
          </a>
        </div>
        <p className="mx-auto mt-8 max-w-md text-[0.8125rem] text-taupe">
          Guardá tu código. Con el link de gestión podés consultar o cancelar tu reserva en cualquier momento.
        </p>
      </div>
    </div>
  )
}
