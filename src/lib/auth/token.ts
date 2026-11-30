import { SignJWT, jwtVerify } from 'jose'

/**
 * Firma/verificación de la sesión de administración (HS256).
 * Sin dependencias de `next/headers` para poder usarse desde proxy.ts.
 */

const isProd = process.env.NODE_ENV === 'production'
export const SESSION_COOKIE = isProd ? '__Host-wb_admin' : 'wb_admin'
export const SESSION_MAX_AGE = 60 * 60 * 8 // 8 horas

type G = typeof globalThis & { __wbDevSecret?: string }

function secret(): Uint8Array {
  const s = process.env.SESSION_SECRET
  if (s && s.length >= 32) return new TextEncoder().encode(s)
  if (isProd) throw new Error('SESSION_SECRET no configurado (mínimo 32 caracteres).')
  // Desarrollo: secreto efímero (las sesiones se invalidan al reiniciar).
  const g = globalThis as G
  g.__wbDevSecret ??= Array.from(crypto.getRandomValues(new Uint8Array(48)), (b) => b.toString(16).padStart(2, '0')).join('')
  return new TextEncoder().encode(g.__wbDevSecret)
}

export type AdminSession = { email: string }

export async function createSessionToken(email: string) {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(email)
    .setIssuedAt()
    .setIssuer('webagus')
    .setAudience('webagus-admin')
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secret())
}

export async function verifySessionToken(token: string | undefined): Promise<AdminSession | null> {
  if (!token || token.length > 2048) return null
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: 'webagus', audience: 'webagus-admin', algorithms: ['HS256'] })
    if (payload.role !== 'admin' || typeof payload.sub !== 'string') return null
    return { email: payload.sub }
  } catch {
    return null
  }
}
