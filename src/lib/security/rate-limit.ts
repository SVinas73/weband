import 'server-only'

/**
 * Rate limiter en memoria (ventana deslizante aproximada).
 * Suficiente para una instancia. Si desplegás en varias instancias
 * serverless, reemplazalo por Upstash Redis / Vercel KV con la misma firma.
 */
type Bucket = { count: number; reset: number }
type G = typeof globalThis & { __wbRate?: Map<string, Bucket>; __wbRateSweep?: number }
const g = globalThis as G
const store = (g.__wbRate ??= new Map())

function sweep(now: number) {
  if (g.__wbRateSweep && now - g.__wbRateSweep < 60_000) return
  g.__wbRateSweep = now
  for (const [k, v] of store) if (v.reset < now) store.delete(k)
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  sweep(now)
  const b = store.get(key)
  if (!b || b.reset < now) {
    store.set(key, { count: 1, reset: now + windowMs })
    return { ok: true, remaining: limit - 1, retryAfter: 0 }
  }
  b.count++
  if (b.count > limit) return { ok: false, remaining: 0, retryAfter: Math.ceil((b.reset - now) / 1000) }
  return { ok: true, remaining: limit - b.count, retryAfter: 0 }
}

export function resetRateLimit(key: string) {
  store.delete(key)
}
