import { apiError, guard, json, readJson } from '@/lib/api'
import { contactSchema, isHumanTiming } from '@/lib/validation'
import { createMessage } from '@/lib/data/messages'
import { emailContactNotification } from '@/lib/email'

export async function POST(req: Request) {
  const blocked = await guard(req, { rate: [5, 10 * 60_000], bucket: 'contact' })
  if (blocked) return blocked
  const parsed = await readJson(req, contactSchema)
  if ('error' in parsed) return parsed.error
  const d = parsed.data
  // Honeypot: respondemos OK para no dar pistas al bot, pero no guardamos nada.
  if (d.website || !isHumanTiming(d.startedAt)) return json({ ok: true })
  try {
    const m = { name: d.name, email: d.email, phone: d.phone || undefined, subject: d.subject, message: d.message }
    await createMessage(m)
    void emailContactNotification(m)
    return json({ ok: true }, 201)
  } catch (e) {
    console.error('[contact]', e)
    return apiError('No pudimos enviar tu mensaje. Intentá nuevamente.', 500)
  }
}
