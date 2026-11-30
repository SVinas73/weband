import 'server-only'
import { db } from '../db'

export type BlockRow = { id: number; date: string; start_min: number | null; end_min: number | null; reason: string | null }

export async function listBlocks(from: string) {
  const c = await db()
  const r = await c.execute({ sql: 'SELECT id, date, start_min, end_min, reason FROM blocks WHERE date >= ? ORDER BY date, start_min', args: [from] })
  return r.rows.map((x) => ({
    id: Number(x.id),
    date: String(x.date),
    start_min: x.start_min == null ? null : Number(x.start_min),
    end_min: x.end_min == null ? null : Number(x.end_min),
    reason: x.reason == null ? null : String(x.reason),
  })) as BlockRow[]
}

export async function addBlock(b: { date: string; start_min: number | null; end_min: number | null; reason?: string }) {
  const c = await db()
  await c.execute({ sql: 'INSERT INTO blocks (date, start_min, end_min, reason) VALUES (?, ?, ?, ?)', args: [b.date, b.start_min, b.end_min, b.reason || null] })
}

export async function deleteBlock(id: number) {
  const c = await db()
  await c.execute({ sql: 'DELETE FROM blocks WHERE id = ?', args: [id] })
}
