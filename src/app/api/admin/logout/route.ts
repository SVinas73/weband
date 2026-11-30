import { guard, json } from '@/lib/api'
import { clearSessionCookie } from '@/lib/auth/session'

export async function POST(req: Request) {
  const blocked = await guard(req)
  if (blocked) return blocked
  await clearSessionCookie()
  return json({ ok: true })
}
