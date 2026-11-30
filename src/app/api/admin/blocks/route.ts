import { guard, json, readJson } from '@/lib/api'
import { addBlock, listBlocks } from '@/lib/data/blocks'
import { blockSchema } from '@/lib/validation'
import { now } from '@/lib/data/bookings'
import { toMin } from '@/lib/time'

export async function GET(req: Request) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  return json({ ok: true, blocks: await listBlocks(now().date) })
}

export async function POST(req: Request) {
  const blocked = await guard(req, { admin: true })
  if (blocked) return blocked
  const parsed = await readJson(req, blockSchema)
  if ('error' in parsed) return parsed.error
  const b = parsed.data
  await addBlock({
    date: b.date,
    start_min: b.allDay ? null : toMin(b.start!),
    end_min: b.allDay ? null : toMin(b.end!),
    reason: b.reason,
  })
  return json({ ok: true }, 201)
}
