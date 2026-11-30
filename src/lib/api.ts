import 'server-only'
import { NextResponse } from 'next/server'
import type { z } from 'zod'
import { rateLimit } from './security/rate-limit'
import { clientIp, isSameOrigin } from './security/request'
import { getAdminSession } from './auth/session'

export const json = <T>(data: T, init?: number | ResponseInit) => NextResponse.json(data, typeof init === 'number' ? { status: init } : init)

export const apiError = (message: string, status = 400, extra?: Record<string, unknown>) =>
  NextResponse.json({ ok: false, error: message, ...extra }, { status })

const MAX_BODY = 16 * 1024

type GuardOpts = {
  /** límite de peticiones por IP: [cantidad, ventana en ms] */
  rate?: [number, number]
  /** nombre del bucket para el rate limit */
  bucket?: string
  /** exigir sesión de administrador */
  admin?: boolean
}

/** Controles comunes: origen, rate limit, sesión admin. Devuelve una Response si hay que cortar. */
export async function guard(req: Request, opts: GuardOpts = {}): Promise<NextResponse | null> {
  const mutating = !['GET', 'HEAD', 'OPTIONS'].includes(req.method)
  if (mutating && !isSameOrigin(req)) return apiError('Origen no permitido', 403)
  if (opts.rate) {
    const [limit, windowMs] = opts.rate
    const r = rateLimit(`${opts.bucket ?? new URL(req.url).pathname}:${clientIp(req)}`, limit, windowMs)
    if (!r.ok) {
      return NextResponse.json(
        { ok: false, error: 'Demasiadas solicitudes. Probá nuevamente en unos minutos.' },
        { status: 429, headers: { 'Retry-After': String(r.retryAfter) } },
      )
    }
  }
  if (opts.admin) {
    const s = await getAdminSession()
    if (!s) return apiError('No autorizado', 401)
  }
  return null
}

/** Lee y valida un body JSON con límite de tamaño. */
export async function readJson<S extends z.ZodType>(req: Request, schema: S): Promise<{ data: z.infer<S> } | { error: NextResponse }> {
  const ct = req.headers.get('content-type') ?? ''
  if (!ct.toLowerCase().startsWith('application/json')) return { error: apiError('Content-Type inválido', 415) }
  const len = Number(req.headers.get('content-length') ?? 0)
  if (len > MAX_BODY) return { error: apiError('Solicitud demasiado grande', 413) }
  let raw: string
  try {
    raw = await req.text()
  } catch {
    return { error: apiError('Solicitud inválida', 400) }
  }
  if (raw.length > MAX_BODY) return { error: apiError('Solicitud demasiado grande', 413) }
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return { error: apiError('JSON inválido', 400) }
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const k = issue.path.join('.') || '_'
      fields[k] ??= issue.message
    }
    return { error: apiError('Revisá los datos ingresados', 422, { fields }) }
  }
  return { data: parsed.data }
}

export const idParam = (v: string) => {
  const n = Number(v)
  return Number.isInteger(n) && n > 0 ? n : null
}
