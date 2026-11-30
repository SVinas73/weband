import 'server-only'
import { db } from '../db'
import { testimonials, type Testimonial } from '@/content/testimonials'

export type Review = { id: number; name: string; email: string | null; rating: number; text: string; service: string | null; status: 'pending' | 'approved' | 'rejected'; created_at: string }

export async function createReview(r: { name: string; email?: string; rating: number; text: string; service?: string }) {
  const c = await db()
  await c.execute({ sql: 'INSERT INTO reviews (name, email, rating, text, service) VALUES (?, ?, ?, ?, ?)', args: [r.name, r.email || null, r.rating, r.text, r.service || null] })
}

export async function listReviews(status?: string) {
  const c = await db()
  const r = await c.execute({
    sql: `SELECT * FROM reviews ${status && status !== 'all' ? 'WHERE status = ?' : ''} ORDER BY created_at DESC LIMIT 500`,
    args: status && status !== 'all' ? [status] : [],
  })
  return r.rows.map((x) => ({ ...x, id: Number(x.id), rating: Number(x.rating) })) as unknown as Review[]
}

export async function updateReview(id: number, status: Review['status']) {
  const c = await db()
  await c.execute({ sql: 'UPDATE reviews SET status = ? WHERE id = ?', args: [status, id] })
}

export async function deleteReview(id: number) {
  const c = await db()
  await c.execute({ sql: 'DELETE FROM reviews WHERE id = ?', args: [id] })
}

export async function pendingReviewsCount() {
  const c = await db()
  const r = await c.execute("SELECT COUNT(*) AS n FROM reviews WHERE status = 'pending'")
  return Number(r.rows[0]?.n ?? 0)
}

/** Opiniones públicas: destacadas fijas + aprobadas desde el panel. */
export async function getPublicTestimonials(): Promise<Testimonial[]> {
  try {
    const approved = await listReviews('approved')
    return [
      ...testimonials,
      ...approved.map((r) => ({ name: r.name, text: r.text, rating: r.rating, service: r.service ?? undefined, date: r.created_at })),
    ]
  } catch (e) {
    console.error('[reviews] no se pudieron leer las opiniones aprobadas', e instanceof Error ? e.message : e)
    return testimonials
  }
}
