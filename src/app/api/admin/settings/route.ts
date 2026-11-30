import { guard, json, readJson } from '@/lib/api'
import { getAvailabilitySettings, saveAvailabilitySettings } from '@/lib/data/settings'
import { availabilitySchema } from '@/lib/validation'

export async function GET(req: Request) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  return json({ ok: true, settings: await getAvailabilitySettings() })
}

export async function PUT(req: Request) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const parsed = await readJson(req, availabilitySchema)
  if ('error' in parsed) return parsed.error
  await saveAvailabilitySettings(parsed.data)
  return json({ ok: true, settings: parsed.data })
}
