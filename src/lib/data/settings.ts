import 'server-only'
import { db } from '../db'
import { DEFAULT_AVAILABILITY, type AvailabilitySettings } from '../availability-types'

const KEY = 'availability'

export async function getAvailabilitySettings(): Promise<AvailabilitySettings> {
  const c = await db()
  const r = await c.execute({ sql: 'SELECT value FROM settings WHERE key = ?', args: [KEY] })
  if (!r.rows[0]) return DEFAULT_AVAILABILITY
  try {
    const parsed = JSON.parse(String(r.rows[0].value)) as Partial<AvailabilitySettings>
    return { ...DEFAULT_AVAILABILITY, ...parsed, weekly: { ...DEFAULT_AVAILABILITY.weekly, ...parsed.weekly } }
  } catch {
    return DEFAULT_AVAILABILITY
  }
}

export async function saveAvailabilitySettings(s: AvailabilitySettings) {
  const c = await db()
  await c.execute({
    sql: 'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    args: [KEY, JSON.stringify(s)],
  })
}
