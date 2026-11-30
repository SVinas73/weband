import 'server-only'
import type { NextRequest } from 'next/server'
import { env } from '../env'

/** IP del cliente (detrás de un proxy de confianza como Vercel/NGINX). */
export function clientIp(req: Request | NextRequest): string {
  const xff = req.headers.get('x-forwarded-for')
  if (xff) return xff.split(',')[0]!.trim().slice(0, 64)
  return (req.headers.get('x-real-ip') ?? 'unknown').slice(0, 64)
}

/**
 * Protección CSRF: las peticiones que modifican datos deben venir
 * del mismo origen. Se valida `Origin` (o `Sec-Fetch-Site` como respaldo).
 */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  const allowed = new Set<string>([env.siteUrl])
  if (host) {
    const proto = req.headers.get('x-forwarded-proto') ?? (env.isProd ? 'https' : 'http')
    allowed.add(`${proto}://${host}`)
  }
  if (origin) return allowed.has(origin)
  const site = req.headers.get('sec-fetch-site')
  return site === 'same-origin' || site === 'none'
}
