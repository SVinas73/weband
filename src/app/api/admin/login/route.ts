import { apiError, guard, json, readJson } from '@/lib/api'
import { loginSchema } from '@/lib/validation'
import { verifyPassword } from '@/lib/auth/password'
import { createSessionToken, setSessionCookie } from '@/lib/auth/session'
import { DEV_ADMIN, adminConfigured, devAdminEnabled, env } from '@/lib/env'
import { rateLimit, resetRateLimit } from '@/lib/security/rate-limit'
import { clientIp } from '@/lib/security/request'
import { timingSafeEqual } from 'node:crypto'

const safeEq = (a: string, b: string) => {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export async function POST(req: Request) {
  const blocked = await guard(req, { rate: [10, 15 * 60_000], bucket: 'admin-login' })
  if (blocked) return blocked
  const parsed = await readJson(req, loginSchema)
  if ('error' in parsed) return parsed.error
  const { email, password } = parsed.data

  const key = `admin-login-fail:${clientIp(req)}:${email}`
  if (!rateLimit(key, 5, 15 * 60_000).ok) return apiError('Demasiados intentos. Esperá 15 minutos.', 429)

  let ok = false
  if (adminConfigured()) {
    const passOk = await verifyPassword(password, env.adminPasswordHash)
    ok = passOk && safeEq(email, env.adminEmail)
  } else if (devAdminEnabled()) {
    ok = safeEq(email, DEV_ADMIN.email) && safeEq(password, DEV_ADMIN.password)
  } else {
    await verifyPassword(password, null)
    return apiError('El acceso de administración no está configurado (ADMIN_EMAIL / ADMIN_PASSWORD_HASH).', 503)
  }

  if (!ok) return apiError('Email o contraseña incorrectos', 401)
  resetRateLimit(key)
  await setSessionCookie(await createSessionToken(email))
  return json({ ok: true })
}
