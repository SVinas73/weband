import 'server-only'
import { db } from '../db'

export type Message = { id: number; name: string; email: string; phone: string | null; subject: string; message: string; status: 'new' | 'read' | 'archived'; created_at: string }

export async function createMessage(m: { name: string; email: string; phone?: string; subject: string; message: string }) {
  const c = await db()
  await c.execute({ sql: 'INSERT INTO messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)', args: [m.name, m.email, m.phone || null, m.subject, m.message] })
}

export async function listMessages(status?: string) {
  const c = await db()
  const r = await c.execute({
    sql: `SELECT * FROM messages ${status && status !== 'all' ? 'WHERE status = ?' : "WHERE status != 'archived'"} ORDER BY created_at DESC LIMIT 500`,
    args: status && status !== 'all' ? [status] : [],
  })
  return r.rows.map((x) => ({ ...x, id: Number(x.id) })) as unknown as Message[]
}

export async function updateMessage(id: number, status: Message['status']) {
  const c = await db()
  await c.execute({ sql: 'UPDATE messages SET status = ? WHERE id = ?', args: [status, id] })
}

export async function deleteMessage(id: number) {
  const c = await db()
  await c.execute({ sql: 'DELETE FROM messages WHERE id = ?', args: [id] })
}

export async function unreadCount() {
  const c = await db()
  const r = await c.execute("SELECT COUNT(*) AS n FROM messages WHERE status = 'new'")
  return Number(r.rows[0]?.n ?? 0)
}
