import 'server-only'
import { cookies } from 'next/headers'
import { SESSION_COOKIE, SESSION_MAX_AGE, verifySessionToken } from './token'

export { createSessionToken, verifySessionToken, SESSION_COOKIE } from './token'

const secure = process.env.NODE_ENV === 'production'

export async function setSessionCookie(token: string) {
  const jar = await cookies()
  jar.set(SESSION_COOKIE, token, { httpOnly: true, secure, sameSite: 'strict', path: '/', maxAge: SESSION_MAX_AGE })
}

export async function clearSessionCookie() {
  const jar = await cookies()
  jar.set(SESSION_COOKIE, '', { httpOnly: true, secure, sameSite: 'strict', path: '/', maxAge: 0 })
}

export async function getAdminSession() {
  const jar = await cookies()
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value)
}
